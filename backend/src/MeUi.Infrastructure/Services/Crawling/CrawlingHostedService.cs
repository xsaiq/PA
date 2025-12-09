using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.EntityFrameworkCore;
using System.Threading.Channels;
using Polly;
using Polly.Retry;
using MeUi.Infrastructure.Data;
using Microsoft.Extensions.DependencyInjection;
using MeUi.Domain.Entities;
using Microsoft.EntityFrameworkCore.Storage;

namespace MeUi.Infrastructure.Services.Crawling;

public class CrawlingHostedService : BackgroundService
{
    private readonly ILogger<CrawlingHostedService> _logger;
    private readonly IServiceProvider _services;
    private readonly CrawlingOptions _options;

    public CrawlingHostedService(ILogger<CrawlingHostedService> logger, IServiceProvider services, IOptions<CrawlingOptions> options)
    {
        _logger = logger;
        _services = services;
        _options = options.Value;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        if (!_options.Enabled)
        {
            _logger.LogInformation("CrawlingHostedService is disabled by configuration.");
            return;
        }

        if (string.IsNullOrEmpty(_options.BaseUrl))
        {
            _logger.LogError("CrawlingHostedService requires BaseUrl to be configured for remote processing.");
            return;
        }

        _logger.LogInformation("CrawlingHostedService starting. Monitoring remote URL: {url}", _options.BaseUrl);

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await ProcessRemoteOnceAsync(stoppingToken);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while processing remote Cymru data");
            }

            await Task.Delay(TimeSpan.FromSeconds(_options.PollIntervalSeconds), stoppingToken);
        }

        _logger.LogInformation("CrawlingHostedService stopping");
    }

    private async Task ProcessRemoteOnceAsync(CancellationToken ct)
    {
        using IServiceScope scope = _services.CreateScope();
        ILogger<CrawlingHostedService> logger = scope.ServiceProvider.GetRequiredService<ILogger<CrawlingHostedService>>();
        HttpClient http = scope.ServiceProvider.GetRequiredService<IHttpClientFactory>().CreateClient("cymru");
        ILogger<CymruCrawler> crawlerLogger = scope.ServiceProvider.GetRequiredService<ILogger<CymruCrawler>>();
        var crawler = new CymruCrawler(http, crawlerLogger, _options);

        var files = (await crawler.ListFilesAsync(ct)).ToList();
        logger.LogInformation("Discovered {count} remote files", files.Count);

        // Channel for produced ThreatEvent staging objects
        var channel = Channel.CreateBounded<ThreatEventStaging>(new BoundedChannelOptions(10000)
        {
            SingleReader = false,
            SingleWriter = true,
            FullMode = BoundedChannelFullMode.Wait
        });

        // Start worker tasks
        Task[] workerTasks = RunWorkersAsync(channel, ct);

        // Batch query processed file names
        List<string> processedFileNames;
        using (IServiceScope checkScope = _services.CreateScope())
        {
            ApplicationDbContext dbCheck = checkScope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            processedFileNames = await dbCheck.CrawlProcessed.Select(c => c.FileName).ToListAsync(ct);
        }

        // Collect new CrawlProcessed rows to insert after all files are processed
        var newProcessedRows = new List<CrawlProcessed>();

        foreach (Uri? uri in files)
        {
            ct.ThrowIfCancellationRequested();
            logger.LogInformation("Considering remote file {uri}", uri);
            string fileName = Path.GetFileName(uri.AbsolutePath);
            if (processedFileNames.Contains(fileName))
            {
                logger.LogInformation("Skipping remote file {file} because it's already processed", fileName);
                continue;
            }

            try
            {
                logger.LogInformation("Streaming remote file {uri}", uri);
                using Stream stream = await crawler.StreamFileAsync(uri, ct);
                using IServiceScope dbScope = _services.CreateScope();
                CymruEnricher enricher = dbScope.ServiceProvider.GetRequiredService<CymruEnricher>();

                await foreach (RawCymruRecord raw in CymruParser.ParseStreamAsync(stream, fileName, ct))
                {
                    foreach (RawCymruRecord variant in CymruEnricher.ExpandByDestinationPorts(raw))
                    {
                        ThreatEventStaging? staging = await enricher.EnrichAsync(variant, ct);
                        if (staging == null)
                        {
                            continue;
                        }


                        await channel.Writer.WriteAsync(staging, ct);
                    }
                }

                logger.LogInformation("Finished producing events from {uri}", uri);

                // Prepare CrawlProcessed row for batch insert
                var cp = new CrawlProcessed { FileName = fileName };
                if (TryExtractDateFromFileName(fileName, out DateTime fd))
                {
                    cp.FileDate = DateTime.SpecifyKind(fd.Date, DateTimeKind.Utc);
                }
                newProcessedRows.Add(cp);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to stream {uri}", uri);
            }
        }

        // Complete writer and wait for workers
        channel.Writer.Complete();
        await Task.WhenAll(workerTasks);

        // Batch insert all new CrawlProcessed rows
        if (newProcessedRows.Count > 0)
        {
            using IServiceScope markScope = _services.CreateScope();
            ApplicationDbContext dbMark = markScope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            dbMark.CrawlProcessed.AddRange(newProcessedRows);
            await dbMark.SaveChangesAsync(ct);
        }
    }

    private Task[] RunWorkersAsync(Channel<ThreatEventStaging> channel, CancellationToken ct)
    {
        var tasks = new List<Task>();
        for (int i = 0; i < Math.Max(1, _options.WorkerCount); i++)
        {
            tasks.Add(Task.Run(async () =>
            {
                AsyncRetryPolicy retryPolicy = GetRetryPolicy();
                var buffer = new List<ThreatEventStaging>(_options.WorkerBatchSize);
                await foreach (ThreatEventStaging item in channel.Reader.ReadAllAsync(ct))
                {
                    buffer.Add(item);
                    if (buffer.Count >= _options.WorkerBatchSize)
                    {
                        await retryPolicy.ExecuteAsync(async () => await PersistBatchAsync(buffer, ct));
                        buffer.Clear();
                    }
                }

                if (buffer.Count > 0)
                {
                    await retryPolicy.ExecuteAsync(async () => await PersistBatchAsync(buffer, ct));
                    buffer.Clear();
                }
            }, ct));
        }

        return tasks.ToArray();
    }

    private AsyncRetryPolicy GetRetryPolicy()
    {
        return Policy.Handle<Exception>().WaitAndRetryAsync(_options.RetryCount, attempt => TimeSpan.FromSeconds(Math.Pow(_options.RetryBaseDelaySeconds, attempt)));
    }

    private async Task PersistBatchAsync(List<ThreatEventStaging> batch, CancellationToken ct)
    {
        using IServiceScope scope = _services.CreateScope();
        ApplicationDbContext db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

        IExecutionStrategy strategy = db.Database.CreateExecutionStrategy();
        await strategy.ExecuteAsync(async () =>
        {
            // Use a transaction to ensure batch atomicity
            await using IDbContextTransaction tx = await db.Database.BeginTransactionAsync(ct);
            try
            {
                // 1) Collect distinct lookup keys from staging
                var asnNums = batch.Select(b => b.AsnNumber).Where(s => !string.IsNullOrEmpty(s)).Distinct().ToList();
                var countryCodes = batch.SelectMany(b => new[] { b.SourceCountryCode, b.DestinationCountryCode }).Where(s => !string.IsNullOrEmpty(s)).Distinct().ToList();
                var protocols = batch.Select(b => b.ProtocolName).Where(s => !string.IsNullOrEmpty(s)).Distinct().ToList();
                var families = batch.Select(b => b.MalwareFamilyName).Where(s => !string.IsNullOrEmpty(s)).Distinct().ToList();

                // 2) Load existing lookup rows
                Dictionary<string, AsnRegistry> existingAsns = await db.AsnRegistries.AsNoTracking().Where(a => asnNums.Contains(a.Number)).ToDictionaryAsync(a => a.Number, ct);
                Dictionary<string, Country> existingCountries = await db.Countries.AsNoTracking().Where(c => countryCodes.Contains(c.Code)).ToDictionaryAsync(c => c.Code, ct);
                Dictionary<string, Protocol> existingProtocols = await db.Protocols.AsNoTracking().Where(p => protocols.Contains(p.Name)).ToDictionaryAsync(p => p.Name, ct);
                Dictionary<string, MalwareFamily> existingFamilies = await db.MalwareFamilies.AsNoTracking().Where(f => families.Contains(f.Name)).ToDictionaryAsync(f => f.Name, ct);

                // 3) Create missing lookup rows in-memory
                var toAddAsns = new List<AsnRegistry>();
                foreach (string? n in asnNums)
                {
                    if (!existingAsns.ContainsKey(n))
                    {
                        ThreatEventStaging? firstMatch = batch.FirstOrDefault(b => b.AsnNumber == n);
                        var a = new AsnRegistry { Number = n, Description = firstMatch?.AsnInfo ?? string.Empty };
                        existingAsns[n] = a;
                        toAddAsns.Add(a);
                    }
                }

                var toAddCountries = new List<Country>();
                foreach (string? c in countryCodes)
                {
                    if (string.IsNullOrEmpty(c))
                    {
                        continue;
                    }
                    if (!existingCountries.ContainsKey(c))
                    {
                        var ctObj = new Country { Code = c, Name = c };
                        existingCountries[c] = ctObj;
                        toAddCountries.Add(ctObj);
                    }
                }

                var toAddProtocols = new List<Protocol>();
                foreach (string? p in protocols)
                {
                    if (string.IsNullOrEmpty(p))
                    {
                        continue;
                    }
                    if (!existingProtocols.ContainsKey(p))
                    {
                        var proto = new Protocol { Name = p };
                        existingProtocols[p] = proto;
                        toAddProtocols.Add(proto);
                    }
                }

                var toAddFamilies = new List<MalwareFamily>();
                foreach (string? f in families)
                {
                    if (string.IsNullOrEmpty(f))
                    {
                        continue;
                    }
                    if (!existingFamilies.ContainsKey(f))
                    {
                        var fam = new MalwareFamily { Name = f };
                        existingFamilies[f] = fam;
                        toAddFamilies.Add(fam);
                    }
                }

                // 4) Persist lookup additions once
                if (toAddAsns.Count > 0)
                {
                    // Double-check that none of these ASNs already exist to prevent tracking conflicts
                    List<string> existingAsnNumbers = await db.AsnRegistries
                        .Where(a => toAddAsns.Select(x => x.Number).Contains(a.Number))
                        .Select(a => a.Number)
                        .ToListAsync(ct);

                    var filteredAsns = toAddAsns.Where(a => !existingAsnNumbers.Contains(a.Number)).ToList();
                    if (filteredAsns.Count > 0)
                    {
                        db.AsnRegistries.AddRange(filteredAsns);
                    }
                }


                if (toAddCountries.Count > 0)
                {
                    List<string> existingCountryCodes = await db.Countries
                        .Where(c => toAddCountries.Select(x => x.Code).Contains(c.Code))
                        .Select(c => c.Code)
                        .ToListAsync(ct);

                    var filteredCountries = toAddCountries.Where(c => !existingCountryCodes.Contains(c.Code)).ToList();
                    if (filteredCountries.Count > 0)
                    {
                        db.Countries.AddRange(filteredCountries);
                    }
                }


                if (toAddProtocols.Count > 0)
                {
                    List<string> existingProtocolNames = await db.Protocols
                        .Where(p => toAddProtocols.Select(x => x.Name).Contains(p.Name))
                        .Select(p => p.Name)
                        .ToListAsync(ct);

                    var filteredProtocols = toAddProtocols.Where(p => !existingProtocolNames.Contains(p.Name)).ToList();
                    if (filteredProtocols.Count > 0)
                    {
                        db.Protocols.AddRange(filteredProtocols);
                    }
                }


                if (toAddFamilies.Count > 0)
                {
                    List<string> existingFamilyNames = await db.MalwareFamilies
                        .Where(f => toAddFamilies.Select(x => x.Name).Contains(f.Name))
                        .Select(f => f.Name)
                        .ToListAsync(ct);

                    var filteredFamilies = toAddFamilies.Where(f => !existingFamilyNames.Contains(f.Name)).ToList();
                    if (filteredFamilies.Count > 0)
                    {
                        db.MalwareFamilies.AddRange(filteredFamilies);
                    }
                }


                if (toAddAsns.Count + toAddCountries.Count + toAddProtocols.Count + toAddFamilies.Count > 0)
                {
                    await db.SaveChangesAsync(ct);

                    // refresh dictionaries with generated IDs
                    if (toAddAsns.Count > 0)
                    {
                        foreach (AsnRegistry a in toAddAsns)
                        {
                            existingAsns[a.Number] = a;
                        }

                    }
                    if (toAddCountries.Count > 0)
                    {
                        foreach (Country c in toAddCountries)
                        {
                            existingCountries[c.Code] = c;
                        }

                    }
                    if (toAddProtocols.Count > 0)
                    {
                        foreach (Protocol p in toAddProtocols)
                        {
                            existingProtocols[p.Name] = p;
                        }

                    }
                    if (toAddFamilies.Count > 0)
                    {
                        foreach (MalwareFamily f in toAddFamilies)
                        {
                            existingFamilies[f.Name] = f;
                        }

                    }
                }

                // 5) Map staging -> ThreatEvent with real FK ids
                var events = new List<ThreatEvent>(batch.Count);
                foreach (ThreatEventStaging s in batch)
                {
                    ThreatEvent e = s.Event;
                    if (!string.IsNullOrEmpty(s.AsnNumber) && existingAsns.TryGetValue(s.AsnNumber, out AsnRegistry? asnObj))
                    {
                        e.AsnRegistryId = asnObj.Id;
                    }


                    if (!string.IsNullOrEmpty(s.SourceCountryCode) && existingCountries.TryGetValue(s.SourceCountryCode, out Country? sc))
                    {
                        e.SourceCountryId = sc.Id;
                    }


                    if (!string.IsNullOrEmpty(s.DestinationCountryCode) && existingCountries.TryGetValue(s.DestinationCountryCode, out Country? dc))
                    {
                        e.DestinationCountryId = dc.Id;
                    }


                    if (!string.IsNullOrEmpty(s.ProtocolName) && existingProtocols.TryGetValue(s.ProtocolName, out Protocol? proto))
                    {
                        e.ProtocolId = proto.Id;
                    }


                    if (!string.IsNullOrEmpty(s.MalwareFamilyName) && existingFamilies.TryGetValue(s.MalwareFamilyName, out MalwareFamily? fam))
                    {
                        e.MalwareFamilyId = fam.Id;
                    }


                    events.Add(e);
                }

                // 6) Bulk insert events (EF will generate minimal SQL per row, but SaveChanges called once)
                db.ThreatEvents.AddRange(events);
                await db.SaveChangesAsync(ct);
                await tx.CommitAsync(ct);
            }
            catch
            {
                await tx.RollbackAsync(ct);
                throw;
            }
        });
    }

    private bool TryExtractDateFromFileName(string fileName, out DateTime date)
    {
        date = default;
        // Expect pattern csirtid_YYYYMMDD.txt
        string pref = "csirtid_";
        if (!fileName.StartsWith(pref, StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string rest = fileName.Substring(pref.Length);
        int dot = rest.IndexOf('.');
        if (dot > 0)
        {
            rest = rest.Substring(0, dot);
        }


        if (rest.Length < 8)
        {
            return false;
        }


        if (DateTime.TryParseExact(rest.Substring(0, 8), "yyyyMMdd", null, System.Globalization.DateTimeStyles.AssumeUniversal | System.Globalization.DateTimeStyles.AdjustToUniversal, out DateTime parsed))
        {
            date = DateTime.SpecifyKind(parsed.Date, DateTimeKind.Utc);
            return true;
        }
        return false;
    }
}

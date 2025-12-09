using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;

namespace MeUi.Infrastructure.Services.Crawling;

public class CymruCrawler
{
    private readonly HttpClient _http;
    private readonly ILogger<CymruCrawler> _logger;
    private readonly CrawlingOptions _options;

    public CymruCrawler(HttpClient http, ILogger<CymruCrawler> logger, CrawlingOptions options)
    {
        _http = http;
        _logger = logger;
        _options = options;
    }

    // Scrape the index page (BaseUrl) and return absolute URLs to csirtid_*.txt files
    public async Task<IEnumerable<Uri>> ListFilesAsync(CancellationToken ct = default)
    {
        if (string.IsNullOrEmpty(_options.BaseUrl))
        {
            return Array.Empty<Uri>();
        }


        string res = await _http.GetStringAsync(_options.BaseUrl, ct).ConfigureAwait(false);

        // Use regex to extract href values that point to csirtid_YYYYMMDD.txt
        var urls = new List<Uri>();
        try
        {
            string pattern = "href\\s*=\\s*[\'\"](?<h>[^\'\"]*csirtid_\\d{8}\\.txt)[\'\"]";
            MatchCollection matches = Regex.Matches(res, pattern, RegexOptions.IgnoreCase);
            foreach (Match m in matches)
            {
                string href = m.Groups["h"].Value;
                try
                {
                    var uri = new Uri(new Uri(_options.BaseUrl), href);
                    urls.Add(uri);
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "Failed to parse href {href}", href);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Failed to parse index page for links");
        }

        // dedupe and sort
        return urls.Distinct(new UriComparer()).OrderBy(u => u.AbsoluteUri).ToList();
    }

    // Stream a remote file by URL
    public async Task<Stream> StreamFileAsync(Uri fileUrl, CancellationToken ct = default)
    {
        HttpResponseMessage resp = await _http.GetAsync(fileUrl, HttpCompletionOption.ResponseHeadersRead, ct).ConfigureAwait(false);
        resp.EnsureSuccessStatusCode();
        return await resp.Content.ReadAsStreamAsync(ct).ConfigureAwait(false);
    }

    private class UriComparer : IEqualityComparer<Uri>
    {
        public bool Equals(Uri? x, Uri? y)
        {
            if (ReferenceEquals(x, y))
            {
                return true;
            }


            if (x == null || y == null)
            {
                return false;
            }


            return string.Equals(x.AbsoluteUri, y.AbsoluteUri, StringComparison.OrdinalIgnoreCase);
        }

        public int GetHashCode(Uri obj)
        {
            return obj.AbsoluteUri?.ToLowerInvariant().GetHashCode() ?? 0;
        }
    }
}

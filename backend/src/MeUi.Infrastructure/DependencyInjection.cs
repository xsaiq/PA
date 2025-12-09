using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;
using MeUi.Infrastructure.Data;
using MeUi.Infrastructure.Data.Repositories;
using MeUi.Infrastructure.Data.Configurations;
using MeUi.Infrastructure.Services;
using System.Net.Http.Headers;
using System.Text;
using MongoDB.Driver;
using Npgsql;
using MeUi.Infrastructure.Data.Seeders;
using ZstdSharp.Unsafe;
using OllamaSharp;
using Microsoft.Extensions.AI;
using Mscc.GenerativeAI.Microsoft;
using Anthropic.SDK.Common;
using Microsoft.Extensions.Logging;
using MeUi.Application.Exceptions;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetExecutiveSummary;
using MeUi.Application.Models.ThreatIntelligentOverview;
using MeUi.Application.Utilities;
using MediatR;
using OpenAI.Chat;

namespace MeUi.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        string connectionString = BuildConnectionString(configuration);
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseNpgsql(connectionString, npgsqlOptions =>
            {
                // Enable retry on failure for better resilience with TimescaleDB
                npgsqlOptions.EnableRetryOnFailure(
                    maxRetryCount: 3,
                    maxRetryDelay: TimeSpan.FromSeconds(5),
                    errorCodesToAdd: null);

                // Configure command timeout for long-running TimescaleDB queries
                npgsqlOptions.CommandTimeout(30);
            }));

        // For parallel analytics needing isolated contexts, repository now creates scopes manually via IServiceScopeFactory.

        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
        services.AddScoped(typeof(IAnalyticsRepository<>), typeof(AnalyticsRepository<>));
        services.AddScoped<IThreatIntelligentOverviewRepository, ThreatIntelligentOverviewRepository>();
        services.AddScoped<ITenantThreatIntelligentOverviewRepository, TenantThreatIntelligentOverviewRepository>();
        services.AddScoped<ITenantThreatActorsRepository, TenantThreatActorsRepository>();
        services.AddScoped<ITenantThreatComplianceRepository, TenantThreatComplianceRepository>();
        services.AddScoped<ITenantThreatGeographicRepository, TenantThreatGeographicRepository>();
        services.AddScoped<ITenantThreatIncidentRepository, TenantThreatIncidentRepository>();
        services.AddScoped<ITenantThreatMalwareRepository, TenantThreatMalwareRepository>();
        services.AddScoped<IThreatComplianceRepository, ThreatComplianceRepository>();
        services.AddScoped<IThreatGeographicRepository, ThreatGeographicRepository>();
        services.AddScoped<IThreatMalwareRepository, ThreatMalwareRepository>();
        services.AddScoped<IThreatTemporalRepository, ThreatTemporalRepository>();
        services.AddScoped<ITenantThreatTemporalRepository, TenantThreatTemporalRepository>();
        services.AddScoped<IThreatNetworkRepository, ThreatNetworkRepository>();
        services.AddScoped<ITenantThreatNetworkRepository, TenantThreatNetworkRepository>();
        services.AddScoped<IThreatIncidentRepository, ThreatIncidentRepository>();
        services.AddScoped<IThreatActorsRepository, ThreatActorsRepository>();
        services.AddScoped<IUnitOfWork, UnitOfWork>();
        // Seeder registrations
        services.AddScoped<LoginMethodSeeder>();
        services.AddScoped<PermissionSeeder>();
        services.AddScoped<TenantPermissionSeeder>();
        services.AddScoped<SuperRoleSeeder>();
        services.AddScoped<SuperRolePermissionSeeder>();
        services.AddScoped<PageGroupSeeder>();
        services.AddScoped<PageSeeder>();
        services.AddScoped<PagePermissionSeeder>();
        services.AddScoped<PageTenantPermissionSeeder>();
        services.AddScoped<SuperUserSeeder>();
        services.AddScoped<DatabaseSeeder>();
        services.AddScoped<IJwtTokenService, JwtTokenService>();
        services.AddScoped<IPasswordHasher, PasswordHasher>();

        // Crawling background service (scaffold)
        services.Configure<Services.Crawling.CrawlingOptions>(configuration.GetSection("Crawling"));
        // Register named HttpClient for remote crawler
        services.AddHttpClient("cymru", (sp, client) =>
        {
            IConfigurationSection cfg = configuration.GetSection("Crawling");
            string? baseUrl = cfg["BaseUrl"];
            if (!string.IsNullOrEmpty(baseUrl))
            {
                client.BaseAddress = new Uri(baseUrl);
            }


            client.Timeout = TimeSpan.FromMinutes(5);

            // Configure Basic Auth if provided
            string? user = cfg["Username"];
            string? pass = cfg["Password"];
            if (!string.IsNullOrEmpty(user) && pass != null)
            {
                string token = Convert.ToBase64String(Encoding.UTF8.GetBytes($"{user}:{pass}"));
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", token);
            }
        });
        // Configure GeoIP DB if path provided
        string? geoPath = configuration["Crawling:GeoIpDbPath"];
        if (!string.IsNullOrEmpty(geoPath))
        {
            services.AddSingleton(sp => new Services.Crawling.GeoIpService(geoPath));
        }

        // Cymru enricher (scoped, depends on ApplicationDbContext and optional GeoIpService)
        services.AddScoped<Services.Crawling.CymruEnricher>();

        services.AddHostedService<Services.Crawling.CrawlingHostedService>();

        services.AddChatClient(sp => CreateChatClient(configuration, sp));
        // services.AddSingleton(new ChatOptions()
        // {
        //     ToolMode = ChatToolMode.Auto,
        //     Tools = GetAlTools()
        // });

        // Register named HttpClient for Ollama API with infinite timeout
        services.AddHttpClient("ollama", client =>
        {
            client.Timeout = Timeout.InfiniteTimeSpan; // No timeout
            if (!string.IsNullOrEmpty(configuration["Llm:Ollama:Uri"]))
            {
                client.BaseAddress = new Uri(configuration["Llm:Ollama:Uri"]!);
            }
        });

        return services;
    }

    private static string BuildConnectionString(IConfiguration configuration)
    {
        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = configuration["Postgresql:Host"] ?? "localhost",
            Port = int.Parse(configuration["Postgresql:Port"] ?? "5432"),
            Username = configuration["Postgresql:Username"] ?? "postgres",
            Password = configuration["Postgresql:Password"] ?? "password",
            Database = configuration["Postgresql:Database"] ?? "meui_unified_db"
        };

        return builder.ConnectionString;
    }

    private static IChatClient CreateChatClient(IConfiguration configuration, IServiceProvider serviceProvider)
    {
        string llmProvider = configuration["Llm:Provider"] ??
            throw new InvalidOperationException("LLM Provider is not configured.");

        return llmProvider.ToLowerInvariant() switch
        {
            "ollama" => ChatClientBuilderChatClientExtensions
                    .AsBuilder(new OllamaApiClient(new HttpClient
                    {
                        BaseAddress = new Uri(configuration["Llm:Ollama:Uri"] ?? "http://localhost:11434"),
                        Timeout = Timeout.InfiniteTimeSpan
                    }, configuration["Llm:Ollama:Model"] ?? "llama3.1"))
                    .UseFunctionInvocation()
                    .UseLogging(serviceProvider.GetRequiredService<ILoggerFactory>())
                    .Build(),
            "openai" => new ChatClient(configuration["Llm:OpenAI:Model"], configuration["Llm:OpenAI:ApiKey"]).AsIChatClient(),
            "gemini" => new GeminiChatClient(
                configuration["Llm:Gemini:ApiKey"]
                    ?? throw new InvalidOperationException("Gemini:ApiKey is not configured."),
                configuration["Llm:Gemini:Model"] ?? "gemini-2.0-flash"),
            _ => throw new InvalidOperationException($"Unsupported LLM Provider: {llmProvider}"),
        };
    }

    private static IList<AITool> GetAlTools()
    {
        return [
            AIFunctionFactory.Create(
                GetCurrentWeather,
                "GetCurrentWeather",
                "Get the current weather information for a location"
            ),
            AIFunctionFactory.Create(
                GetNearbyAttractions,
                "GetNearbyAttractions",
                "Get a list of nearby attractions for a location"
            )
        ];
    }

    private static string GetCurrentWeather(string location = "current location")
        => Random.Shared.NextDouble() > 0.5 ? $"It's sunny in {location}" : $"It's raining in {location}";

    private static string GetNearbyAttractions(string location = "current location", int limit = 5)
    {
        string[] attractions = ["Museum", "Park", "Restaurant", "Shopping Mall", "Theater"];
        IEnumerable<string> randomAttractions = attractions.OrderBy(x => Random.Shared.Next()).Take(limit);
        return $"Nearby attractions in {location}: {string.Join(", ", randomAttractions)}";
    }
}
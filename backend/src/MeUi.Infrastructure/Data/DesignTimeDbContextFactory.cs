using System;
using System.IO;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using Npgsql;

namespace MeUi.Infrastructure.Data;

/// <summary>
/// Design-time factory so EF tools can create the ApplicationDbContext when running migrations.
/// It reads configuration from nearby appsettings.json files and environment variables.
/// </summary>
public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<ApplicationDbContext>
{
    public ApplicationDbContext CreateDbContext(string[] args)
    {
        // Prefer configuration files in repository root or MeUi.Api project, then env vars
        string basePath = Directory.GetCurrentDirectory();

        IConfigurationRoot config = new ConfigurationBuilder()
            .SetBasePath(basePath)
            .AddJsonFile(Path.Combine(basePath, "appsettings.json"), optional: true)
            .AddJsonFile(Path.Combine(basePath, "..", "..", "appsettings.json"), optional: true)
            .AddJsonFile(Path.Combine(basePath, "..", "MeUi.Api", "appsettings.json"), optional: true)
            .AddEnvironmentVariables()
            .Build();

        string host = config["Postgresql:Host"] ?? "localhost";
        int port = int.Parse(config["Postgresql:Port"] ?? "5432");
        string user = config["Postgresql:Username"] ?? "postgres";
        string pass = config["Postgresql:Password"] ?? "password";
        string db = config["Postgresql:Database"] ?? "meui_unified_db";

        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = host,
            Port = port,
            Username = user,
            Password = pass,
            Database = db
        };

        var optionsBuilder = new DbContextOptionsBuilder<ApplicationDbContext>();
        optionsBuilder.UseNpgsql(builder.ConnectionString, opt => opt.EnableRetryOnFailure(maxRetryCount: 3, maxRetryDelay: TimeSpan.FromSeconds(5), errorCodesToAdd: null));

        return new ApplicationDbContext(optionsBuilder.Options);
    }
}

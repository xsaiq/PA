using System;

namespace MeUi.Infrastructure.Services.Crawling;

public class CrawlingOptions
{
    public bool Enabled { get; set; } = true;
    public int PollIntervalSeconds { get; set; } = 3600; // how often to scan for new files
    public int BatchSize { get; set; } = 2000;
    // Worker and retry tuning
    public int WorkerCount { get; set; } = Math.Max(1, Environment.ProcessorCount / 2);
    public int WorkerBatchSize { get; set; } = 500;
    public int RetryCount { get; set; } = 3;
    public int RetryBaseDelaySeconds { get; set; } = 2;
    // Remote scraping settings
    public string? BaseUrl { get; set; }
    public string? Username { get; set; }
    public string? Password { get; set; }
}

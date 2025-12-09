using System;

namespace MeUi.Domain.Entities;

public class CrawlProcessed : BaseEntity
{
    // Original filename (e.g. csirtid_20240626.txt)
    public string FileName { get; set; } = string.Empty;

    // Logical date encoded in the file name (if present)
    public DateTime? FileDate { get; set; }

    // When the file was processed successfully
    public DateTime ProcessedAt { get; set; } = DateTime.UtcNow;
}

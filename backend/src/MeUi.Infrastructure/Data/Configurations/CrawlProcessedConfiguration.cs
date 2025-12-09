using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class CrawlProcessedConfiguration : IEntityTypeConfiguration<CrawlProcessed>
{
    public void Configure(EntityTypeBuilder<CrawlProcessed> builder)
    {
        builder.HasKey(e => e.Id);
        builder.Property(e => e.FileName).IsRequired().HasMaxLength(200);
        builder.HasIndex(e => e.FileName).IsUnique();
        builder.HasIndex(e => e.FileDate);
        builder.Property(e => e.ProcessedAt).IsRequired();
    }
}

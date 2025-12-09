using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class AiAgentToolConfiguration : IEntityTypeConfiguration<AiAgentTool>
{
    public void Configure(EntityTypeBuilder<AiAgentTool> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Description).HasMaxLength(500);
        builder.Property(x => x.ToolType).IsRequired().HasMaxLength(50);
        builder.Property(x => x.FunctionName).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Parameters).HasColumnType("text");
        builder.Property(x => x.IsActive).HasDefaultValue(true);
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.UpdatedAt);
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => x.Name).IsUnique().HasFilter("\"DeletedAt\" IS NULL");
        builder.HasIndex(x => x.ToolType);
        builder.HasIndex(x => x.IsActive);
        builder.HasIndex(x => x.DeletedAt);
    }
}

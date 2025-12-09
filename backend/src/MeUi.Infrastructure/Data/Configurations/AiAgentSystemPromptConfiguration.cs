using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class AiAgentSystemPromptConfiguration : IEntityTypeConfiguration<AiAgentSystemPrompt>
{
    public void Configure(EntityTypeBuilder<AiAgentSystemPrompt> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Name).IsRequired().HasMaxLength(100);
        builder.Property(x => x.Content).IsRequired().HasColumnType("text");
        builder.Property(x => x.IsDefault).HasDefaultValue(false);
        builder.Property(x => x.IsActive).HasDefaultValue(true);
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.UpdatedAt);
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => x.Name).IsUnique().HasFilter("\"DeletedAt\" IS NULL");
        builder.HasIndex(x => x.IsDefault).HasFilter("\"IsDefault\" = true AND \"DeletedAt\" IS NULL");
        builder.HasIndex(x => x.IsActive);
        builder.HasIndex(x => x.DeletedAt);
    }
}

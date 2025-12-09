using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class AiAgentSessionConfiguration : IEntityTypeConfiguration<AiAgentSession>
{
    public void Configure(EntityTypeBuilder<AiAgentSession> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.SessionTitle).HasMaxLength(200);
        builder.Property(x => x.StartedAt).IsRequired();
        builder.Property(x => x.LastActivityAt).IsRequired();
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.UpdatedAt);
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => x.StartedAt);
        builder.HasIndex(x => x.LastActivityAt);
        builder.HasIndex(x => x.DeletedAt);

        builder.HasOne(x => x.SystemPrompt)
            .WithMany()
            .HasForeignKey("SystemPromptId")
            .OnDelete(DeleteBehavior.SetNull);

        builder.HasMany(x => x.ChatSessions)
            .WithOne(x => x.Session)
            .HasForeignKey(x => x.SessionId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.UserAiAgentSessions)
            .WithOne(x => x.AiAgentSession)
            .HasForeignKey(x => x.AiAgentSessionId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.TenantUserAiAgentSessions)
            .WithOne(x => x.AiAgentSession)
            .HasForeignKey(x => x.AiAgentSessionId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class TenantUserAiAgentSessionConfiguration : IEntityTypeConfiguration<TenantUserAiAgentSession>
{
    public void Configure(EntityTypeBuilder<TenantUserAiAgentSession> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.TenantUserId).IsRequired();
        builder.Property(x => x.AiAgentSessionId).IsRequired();
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.UpdatedAt);
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => new { x.TenantUserId, x.AiAgentSessionId }).IsUnique();
        builder.HasIndex(x => x.DeletedAt);

        builder.HasOne(x => x.TenantUser)
            .WithMany(x => x.TenantUserAiAgentSessions)
            .HasForeignKey(x => x.TenantUserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.AiAgentSession)
            .WithMany(x => x.TenantUserAiAgentSessions)
            .HasForeignKey(x => x.AiAgentSessionId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

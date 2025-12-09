using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class UserAiAgentSessionConfiguration : IEntityTypeConfiguration<UserAiAgentSession>
{
    public void Configure(EntityTypeBuilder<UserAiAgentSession> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.UserId).IsRequired();
        builder.Property(x => x.AiAgentSessionId).IsRequired();
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.UpdatedAt);
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => new { x.UserId, x.AiAgentSessionId }).IsUnique();
        builder.HasIndex(x => x.DeletedAt);

        builder.HasOne(x => x.User)
            .WithMany(x => x.UserAiAgentSessions)
            .HasForeignKey(x => x.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.AiAgentSession)
            .WithMany(x => x.UserAiAgentSessions)
            .HasForeignKey(x => x.AiAgentSessionId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

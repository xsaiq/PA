using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Data.Configurations;

public class AiAgentChatSessionConfiguration : IEntityTypeConfiguration<AiAgentChatSession>
{
    public void Configure(EntityTypeBuilder<AiAgentChatSession> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.SessionId).IsRequired();
        builder.Property(x => x.Role).IsRequired().HasMaxLength(50);
        builder.Property(x => x.Content).HasColumnType("text");
        builder.Property(x => x.CreatedAt).IsRequired();
        builder.Property(x => x.DeletedAt);

        builder.HasIndex(x => x.SessionId);
        builder.HasIndex(x => x.CreatedAt);
        builder.HasIndex(x => x.DeletedAt);

        builder.HasOne(x => x.Session)
            .WithMany(x => x.ChatSessions)
            .HasForeignKey(x => x.SessionId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

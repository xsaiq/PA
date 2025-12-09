namespace MeUi.Domain.Entities;

public class UserAiAgentSession : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid AiAgentSessionId { get; set; }

    public User User { get; set; } = null!;
    public AiAgentSession AiAgentSession { get; set; } = null!;
}

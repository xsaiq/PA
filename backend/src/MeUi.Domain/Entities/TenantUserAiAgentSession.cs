namespace MeUi.Domain.Entities;

public class TenantUserAiAgentSession : BaseEntity
{
    public Guid TenantUserId { get; set; }
    public Guid AiAgentSessionId { get; set; }

    public TenantUser TenantUser { get; set; } = null!;
    public AiAgentSession AiAgentSession { get; set; } = null!;
}

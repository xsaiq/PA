namespace MeUi.Domain.Entities;

public class AiAgentSession : BaseEntity
{
    public string SessionTitle { get; set; } = string.Empty;
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime LastActivityAt { get; set; } = DateTime.UtcNow;

    public AiAgentSystemPrompt? SystemPrompt { get; set; }
    public virtual ICollection<AiAgentChatSession> ChatSessions { get; set; } = [];
    public virtual ICollection<UserAiAgentSession> UserAiAgentSessions { get; set; } = [];
    public virtual ICollection<TenantUserAiAgentSession> TenantUserAiAgentSessions { get; set; } = [];
}

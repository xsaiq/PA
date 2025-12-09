namespace MeUi.Domain.Entities;

public class AiAgentChatSession : BaseEntity
{
    public int Order { get; set; }
    public Guid SessionId { get; set; }
    public string Role { get; set; } = string.Empty; // 'user', 'assistant', 'system', 'tool_call', 'tool_result'
    public string? Content { get; set; }

    public AiAgentSession Session { get; set; } = null!;
}

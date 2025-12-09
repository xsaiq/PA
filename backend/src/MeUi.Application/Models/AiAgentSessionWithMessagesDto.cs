namespace MeUi.Application.Models;

public class AiAgentSessionWithMessagesDto
{
    public Guid Id { get; set; }
    public string SessionTitle { get; set; } = string.Empty;
    public DateTime StartedAt { get; set; }
    public DateTime LastActivityAt { get; set; }
    public List<AiAgentChatMessageDto> Messages { get; set; } = [];
}

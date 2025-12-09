namespace MeUi.Application.Models;

public class AiAgentChatMessageDto
{
    public int Order { get; set; }
    public string Role { get; set; } = string.Empty;
    public object Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

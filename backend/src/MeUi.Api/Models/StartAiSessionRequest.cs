namespace MeUi.Api.Models;

public class StartAiSessionRequest
{
    public Guid SessionId { get; set; }
    public string FirstChatMessage { get; set; } = string.Empty;
}

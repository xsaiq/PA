namespace MeUi.Api.Models;

public class ContinueAiSessionRequest
{
    public Guid SessionId { get; set; }
    public string Message { get; set; } = string.Empty;
}

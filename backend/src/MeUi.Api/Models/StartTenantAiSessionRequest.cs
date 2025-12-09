using MeUi.Application.Models;

namespace MeUi.Api.Models;

public class StartTenantAiSessionRequest : ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid SessionId { get; set; }
    public string FirstChatMessage { get; set; } = string.Empty;
}

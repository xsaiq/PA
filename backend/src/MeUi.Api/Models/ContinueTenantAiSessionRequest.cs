using MeUi.Application.Models;

namespace MeUi.Api.Models;

public class ContinueTenantAiSessionRequest : ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid SessionId { get; set; }
    public string Message { get; set; } = string.Empty;
}

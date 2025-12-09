using MeUi.Application.Models;

namespace MeUi.Api.Models;

public class GetTenantAiSessionRequest : ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid SessionId { get; set; }
}

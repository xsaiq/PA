using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSession;

public class GetTenantAiSessionQuery : IRequest<AiAgentSessionDto>, ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
}

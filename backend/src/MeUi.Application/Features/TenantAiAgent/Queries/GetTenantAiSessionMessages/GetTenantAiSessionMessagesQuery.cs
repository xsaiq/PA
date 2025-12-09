using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionMessages;

public class GetTenantAiSessionMessagesQuery : IRequest<AiAgentSessionWithMessagesDto>, ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
}

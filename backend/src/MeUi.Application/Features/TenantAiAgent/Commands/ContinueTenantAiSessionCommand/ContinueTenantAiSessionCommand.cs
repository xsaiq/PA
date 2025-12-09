using MediatR;
using MeUi.Application.Models;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Features.TenantAiAgent.Commands.ContinueTenantAiSessionCommand;

public class ContinueTenantAiSessionCommand : IRequest<IAsyncEnumerable<ChatResponseUpdate>>, ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
    public string Message { get; set; } = string.Empty;
}

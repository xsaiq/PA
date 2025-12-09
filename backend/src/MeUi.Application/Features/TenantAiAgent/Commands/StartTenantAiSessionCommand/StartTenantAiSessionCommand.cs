using MediatR;
using MeUi.Application.Models;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Features.TenantAiAgent.Commands.StartTenantAiSessionCommand;

public class StartTenantAiSessionCommand : IRequest<IAsyncEnumerable<ChatResponseUpdate>>, ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
    public string FirstChatMessage { get; set; } = string.Empty;
}

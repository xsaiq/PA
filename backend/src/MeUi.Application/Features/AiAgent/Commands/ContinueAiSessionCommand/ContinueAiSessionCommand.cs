using MediatR;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Features.AiAgent.Commands.ContinueAiSessionCommand;

public class ContinueAiSessionCommand : IRequest<IAsyncEnumerable<ChatResponseUpdate>>
{
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
    public string Message { get; set; } = string.Empty;
}

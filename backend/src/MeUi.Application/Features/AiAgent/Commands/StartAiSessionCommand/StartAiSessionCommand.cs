using MediatR;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Features.AiAgent.Commands.StartAiSessionCommand;

public class StartAiSessionCommand : IRequest<IAsyncEnumerable<ChatResponseUpdate>>
{
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
    public string FirstChatMessage { get; set; }
}

using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSessionMessages;

public class GetAiSessionMessagesQuery : IRequest<AiAgentSessionWithMessagesDto>
{
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
}

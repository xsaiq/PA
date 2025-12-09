using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSession;

public class GetAiSessionQuery : IRequest<AiAgentSessionDto>
{
    public Guid UserId { get; set; }
    public Guid SessionId { get; set; }
}

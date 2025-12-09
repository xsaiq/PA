using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSession;

public class GetAiSessionQueryHandler : IRequestHandler<GetAiSessionQuery, AiAgentSessionDto>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<UserAiAgentSession> _userAiAgentSessionRepository;

    public GetAiSessionQueryHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<UserAiAgentSession> userAiAgentSessionRepository)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _userAiAgentSessionRepository = userAiAgentSessionRepository;
    }

    public async Task<AiAgentSessionDto> Handle(GetAiSessionQuery request, CancellationToken cancellationToken)
    {
        AiAgentSession? session = await _aiAgentSessionRepository.FirstOrDefaultAsync(s => s.Id == request.SessionId, cancellationToken) ??
            throw new BadRequestException("Session not found.");

        bool hasAccess = await _userAiAgentSessionRepository.ExistsAsync(
            uas => uas.UserId == request.UserId && uas.AiAgentSessionId == request.SessionId, cancellationToken);

        if (!hasAccess)
        {
            throw new ForbiddenException("You don't have access to this session.");
        }

        return new AiAgentSessionDto
        {
            Id = session.Id,
            SessionTitle = session.SessionTitle,
            StartedAt = session.StartedAt,
            LastActivityAt = session.LastActivityAt
        };
    }
}

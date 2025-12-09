using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Domain.Entities;
using System.Linq.Expressions;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSessionsPaginated;

public class GetAiSessionsPaginatedQueryHandler : IRequestHandler<GetAiSessionsPaginatedQuery, PaginatedDto<AiAgentSessionDto>>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<UserAiAgentSession> _userAiAgentSessionRepository;

    public GetAiSessionsPaginatedQueryHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<UserAiAgentSession> userAiAgentSessionRepository)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _userAiAgentSessionRepository = userAiAgentSessionRepository;
    }

    public async Task<PaginatedDto<AiAgentSessionDto>> Handle(GetAiSessionsPaginatedQuery request, CancellationToken ct)
    {
        IEnumerable<Guid> userSessionIds = (await _userAiAgentSessionRepository.FindAsync(
            uas => uas.UserId == request.UserId, ct))
            .Select(uas => uas.AiAgentSessionId);

        Expression<Func<AiAgentSession, bool>> predicate = session => userSessionIds.Contains(session.Id);

        if (!string.IsNullOrWhiteSpace(request.Search))
        {
            string searchTerm = request.Search.ToLower();
            predicate = session => userSessionIds.Contains(session.Id) &&
                                 session.SessionTitle.ToLower().Contains(searchTerm);
        }

        Expression<Func<AiAgentSession, object>> orderBy = GetOrderByExpression(request.SortBy);

        (IEnumerable<AiAgentSession> sessions, int totalItems) = await _aiAgentSessionRepository.GetPaginatedAsync(
            predicate: predicate,
            orderBy: orderBy,
            orderByDescending: request.IsDescending,
            skip: (request.ValidatedPage - 1) * request.ValidatedPageSize,
            take: request.ValidatedPageSize,
            ct: ct
        );

        IEnumerable<AiAgentSessionDto> sessionDtos = sessions.Adapt<IEnumerable<AiAgentSessionDto>>();

        return new PaginatedDto<AiAgentSessionDto>
        {
            Items = sessionDtos,
            TotalItems = totalItems,
            Page = request.ValidatedPage,
            PageSize = request.ValidatedPageSize,
        };
    }

    private static Expression<Func<AiAgentSession, object>> GetOrderByExpression(string? sortBy)
    {
        return sortBy?.ToLower() switch
        {
            "sessiontitle" or "title" => session => session.SessionTitle,
            "startedat" or "created" => session => session.StartedAt,
            "lastactivityat" or "lastactivity" => session => session.LastActivityAt,
            _ => session => session.LastActivityAt
        };
    }
}

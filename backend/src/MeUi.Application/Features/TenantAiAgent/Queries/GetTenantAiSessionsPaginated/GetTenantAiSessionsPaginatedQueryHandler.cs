using System.Linq.Expressions;
using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Models;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionsPaginated;

public class GetTenantAiSessionsPaginatedQueryHandler : IRequestHandler<GetTenantAiSessionsPaginatedQuery, PaginatedDto<AiAgentSessionDto>>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<TenantUserAiAgentSession> _tenantUserAiAgentSessionRepository;
    private readonly IRepository<TenantUser> _tenantUserRepository;

    public GetTenantAiSessionsPaginatedQueryHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<TenantUserAiAgentSession> tenantUserAiAgentSessionRepository,
        IRepository<TenantUser> tenantUserRepository)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _tenantUserAiAgentSessionRepository = tenantUserAiAgentSessionRepository;
        _tenantUserRepository = tenantUserRepository;
    }

    public async Task<PaginatedDto<AiAgentSessionDto>> Handle(GetTenantAiSessionsPaginatedQuery request, CancellationToken ct)
    {
        // Verify tenant user exists
        TenantUser tenantUser = await _tenantUserRepository.FirstOrDefaultAsync(
            u => u.Id == request.UserId && u.TenantId == request.TenantId, ct) ??
            throw new BadRequestException("Tenant user not found.");

        IEnumerable<Guid> userSessionIds = (await _tenantUserAiAgentSessionRepository.FindAsync(
            uas => uas.TenantUserId == request.UserId, ct))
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

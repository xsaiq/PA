using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSessionsPaginated;

public record GetAiSessionsPaginatedQuery : BasePaginatedQuery<AiAgentSessionDto>
{
    public Guid UserId { get; set; }

    public GetAiSessionsPaginatedQuery()
    {
        SortBy = "LastActivityAt";
        SortDirection = "desc";
    }
}

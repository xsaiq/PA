using MeUi.Application.Models;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionsPaginated;

public record GetTenantAiSessionsPaginatedQuery : BasePaginatedQuery<AiAgentSessionDto>, ITenantRequest
{
    public Guid TenantId { get; set; }
    public Guid UserId { get; set; }

    public GetTenantAiSessionsPaginatedQuery()
    {
        SortBy = "LastActivityAt";
        SortDirection = "desc";
    }
}

using MeUi.Application.Models;

namespace MeUi.Api.Models;

public class GetTenantAiSessionsPaginatedRequest : ITenantRequest
{
    public Guid TenantId { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
    public string? Search { get; set; }
    public string? SortBy { get; set; }
    public string SortDirection { get; set; } = "desc";
}

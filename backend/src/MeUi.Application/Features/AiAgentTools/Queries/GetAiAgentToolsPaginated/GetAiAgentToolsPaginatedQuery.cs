using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolsPaginated;

public record GetAiAgentToolsPaginatedQuery : BasePaginatedQuery<AiAgentToolDto>
{
    public string? ToolType { get; set; }
    public bool? IsActive { get; set; }
}

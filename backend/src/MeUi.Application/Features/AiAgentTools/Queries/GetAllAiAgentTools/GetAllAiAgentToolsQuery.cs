using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAllAiAgentTools;

public record GetAllAiAgentToolsQuery : IRequest<IEnumerable<AiAgentToolDto>>
{
    public string? ToolType { get; set; }
    public bool? IsActive { get; set; }
}

using MediatR;

namespace MeUi.Application.Features.AiAgentTools.Commands.CreateAiAgentTool;

public record CreateAiAgentToolCommand : IRequest<Guid>
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string ToolType { get; set; } = string.Empty;
    public string FunctionName { get; set; } = string.Empty;
    public string? Parameters { get; set; }
    public bool IsActive { get; set; } = true;
}

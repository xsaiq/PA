using MediatR;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.CreateAiAgentSystemPrompt;

public record CreateAiAgentSystemPromptCommand : IRequest<Guid>
{
    public string Name { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool IsDefault { get; set; } = false;
    public bool IsActive { get; set; } = true;
}

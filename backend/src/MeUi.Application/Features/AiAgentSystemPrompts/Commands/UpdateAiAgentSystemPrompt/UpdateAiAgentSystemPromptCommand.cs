using MediatR;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.UpdateAiAgentSystemPrompt;

public record UpdateAiAgentSystemPromptCommand : IRequest<Guid>
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool IsDefault { get; set; } = false;
    public bool IsActive { get; set; } = true;
}

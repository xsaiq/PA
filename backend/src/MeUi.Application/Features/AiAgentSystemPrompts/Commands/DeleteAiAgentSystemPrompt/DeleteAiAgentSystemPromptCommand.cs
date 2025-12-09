using MediatR;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.DeleteAiAgentSystemPrompt;

public record DeleteAiAgentSystemPromptCommand : IRequest<Guid>
{
    public Guid Id { get; set; }
}

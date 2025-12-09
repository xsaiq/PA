using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAllAiAgentSystemPrompts;

public record GetAllAiAgentSystemPromptsQuery : IRequest<IEnumerable<AiAgentSystemPromptDto>>
{
    public bool? IsDefault { get; set; }
    public bool? IsActive { get; set; }
}

using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptsPaginated;

public record GetAiAgentSystemPromptsPaginatedQuery : BasePaginatedQuery<AiAgentSystemPromptDto>
{
    public bool? IsDefault { get; set; }
    public bool? IsActive { get; set; }
}

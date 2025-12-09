using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptById;

public record GetAiAgentSystemPromptByIdQuery : IRequest<AiAgentSystemPromptDto>
{
    public Guid Id { get; set; }
}

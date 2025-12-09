using FluentValidation;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptsPaginated;

public class GetAiAgentSystemPromptsPaginatedQueryValidator : AbstractValidator<GetAiAgentSystemPromptsPaginatedQuery>
{
    public GetAiAgentSystemPromptsPaginatedQueryValidator()
    {
        // Include base validation rules
        Include(new BasePaginatedQueryValidator<AiAgentSystemPromptDto>());
    }
}

using FluentValidation;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolById;

public class GetAiAgentToolByIdQueryValidator : AbstractValidator<GetAiAgentToolByIdQuery>
{
    public GetAiAgentToolByIdQueryValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty()
            .WithMessage("Id is required.");
    }
}

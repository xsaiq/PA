using FluentValidation;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSession;

public class GetAiSessionQueryValidator : AbstractValidator<GetAiSessionQuery>
{
    public GetAiSessionQueryValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required");

        RuleFor(x => x.SessionId)
            .NotEmpty()
            .WithMessage("Session ID is required");
    }
}

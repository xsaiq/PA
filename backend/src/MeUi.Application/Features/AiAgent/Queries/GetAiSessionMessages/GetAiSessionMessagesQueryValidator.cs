using FluentValidation;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSessionMessages;

public class GetAiSessionMessagesQueryValidator : AbstractValidator<GetAiSessionMessagesQuery>
{
    public GetAiSessionMessagesQueryValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required");

        RuleFor(x => x.SessionId)
            .NotEmpty()
            .WithMessage("Session ID is required");
    }
}

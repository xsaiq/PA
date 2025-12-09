using FluentValidation;

namespace MeUi.Application.Features.AiAgent.Commands.ContinueAiSessionCommand;

public class ContinueAiSessionCommandValidator : AbstractValidator<ContinueAiSessionCommand>
{
    public ContinueAiSessionCommandValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required.");

        RuleFor(x => x.SessionId)
            .NotEmpty()
            .WithMessage("Session ID is required.");

        RuleFor(x => x.Message)
            .NotEmpty()
            .WithMessage("Message is required.")
            .MaximumLength(4000)
            .WithMessage("Message must not exceed 4000 characters.")
            .MinimumLength(1)
            .WithMessage("Message must contain at least one character.")
            .Must(message => !string.IsNullOrWhiteSpace(message))
            .WithMessage("Message cannot be empty or contain only whitespace.");
    }
}

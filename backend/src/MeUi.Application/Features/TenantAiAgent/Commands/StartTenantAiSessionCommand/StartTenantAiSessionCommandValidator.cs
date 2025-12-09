using FluentValidation;

namespace MeUi.Application.Features.TenantAiAgent.Commands.StartTenantAiSessionCommand;

public class StartTenantAiSessionCommandValidator : AbstractValidator<StartTenantAiSessionCommand>
{
    public StartTenantAiSessionCommandValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required.");

        RuleFor(x => x.TenantId)
            .NotEmpty()
            .WithMessage("Tenant ID is required.");

        RuleFor(x => x.SessionId)
            .NotEmpty()
            .WithMessage("Session ID is required.");

        RuleFor(x => x.FirstChatMessage)
            .NotEmpty()
            .WithMessage("First chat message is required.")
            .MaximumLength(4000)
            .WithMessage("First chat message must not exceed 4000 characters.")
            .MinimumLength(1)
            .WithMessage("First chat message must contain at least one character.")
            .Must(message => !string.IsNullOrWhiteSpace(message))
            .WithMessage("First chat message cannot be empty or contain only whitespace.");
    }
}

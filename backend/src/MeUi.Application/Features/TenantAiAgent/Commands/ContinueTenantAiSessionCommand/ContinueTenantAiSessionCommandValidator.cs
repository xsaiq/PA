using FluentValidation;

namespace MeUi.Application.Features.TenantAiAgent.Commands.ContinueTenantAiSessionCommand;

public class ContinueTenantAiSessionCommandValidator : AbstractValidator<ContinueTenantAiSessionCommand>
{
    public ContinueTenantAiSessionCommandValidator()
    {
        RuleFor(v => v.TenantId)
            .NotEmpty()
            .WithMessage("TenantId is required.");

        RuleFor(v => v.UserId)
            .NotEmpty()
            .WithMessage("UserId is required.");

        RuleFor(v => v.SessionId)
            .NotEmpty()
            .WithMessage("SessionId is required.");

        RuleFor(v => v.Message)
            .NotEmpty()
            .WithMessage("Message is required.")
            .MaximumLength(10000)
            .WithMessage("Message cannot exceed 10000 characters.");
    }
}

using FluentValidation;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.CreateAiAgentSystemPrompt;

public class CreateAiAgentSystemPromptCommandValidator : AbstractValidator<CreateAiAgentSystemPromptCommand>
{
    public CreateAiAgentSystemPromptCommandValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .WithMessage("Name is required.")
            .MaximumLength(100)
            .WithMessage("Name must not exceed 100 characters.")
            .Matches("^[a-zA-Z0-9_.-]*$")
            .WithMessage("Name can only contain letters, numbers, dots, hyphens, and underscores.");

        RuleFor(x => x.Content)
            .NotEmpty()
            .WithMessage("Content is required.")
            .MaximumLength(8000)
            .WithMessage("Content must not exceed 8000 characters.");
    }
}

using FluentValidation;

namespace MeUi.Application.Features.AiAgentTools.Commands.DeleteAiAgentTool;

public class DeleteAiAgentToolCommandValidator : AbstractValidator<DeleteAiAgentToolCommand>
{
    public DeleteAiAgentToolCommandValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty()
            .WithMessage("Id is required.");
    }
}

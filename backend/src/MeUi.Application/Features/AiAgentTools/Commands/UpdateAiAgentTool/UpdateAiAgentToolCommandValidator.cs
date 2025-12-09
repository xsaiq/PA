using FluentValidation;

namespace MeUi.Application.Features.AiAgentTools.Commands.UpdateAiAgentTool;

public class UpdateAiAgentToolCommandValidator : AbstractValidator<UpdateAiAgentToolCommand>
{
    public UpdateAiAgentToolCommandValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty()
            .WithMessage("Id is required.");

        RuleFor(x => x.Name)
            .NotEmpty()
            .WithMessage("Name is required.")
            .MaximumLength(100)
            .WithMessage("Name must not exceed 100 characters.")
            .Matches("^[a-zA-Z0-9_.-]*$")
            .WithMessage("Name can only contain letters, numbers, dots, hyphens, and underscores.");

        RuleFor(x => x.Description)
            .MaximumLength(500)
            .When(x => !string.IsNullOrEmpty(x.Description))
            .WithMessage("Description must not exceed 500 characters.");

        RuleFor(x => x.ToolType)
            .NotEmpty()
            .WithMessage("Tool type is required.")
            .MaximumLength(50)
            .WithMessage("Tool type must not exceed 50 characters.")
            .Must(type => new[] { "database_query", "threat_analysis", "report_generation", "incident_creation" }.Contains(type))
            .WithMessage("Tool type must be one of: database_query, threat_analysis, report_generation, incident_creation.");

        RuleFor(x => x.FunctionName)
            .NotEmpty()
            .WithMessage("Function name is required.")
            .MaximumLength(100)
            .WithMessage("Function name must not exceed 100 characters.")
            .Matches("^[a-zA-Z0-9_.-]*$")
            .WithMessage("Function name can only contain letters, numbers, dots, hyphens, and underscores.");

        RuleFor(x => x.Parameters)
            .MaximumLength(4000)
            .When(x => !string.IsNullOrEmpty(x.Parameters))
            .WithMessage("Parameters must not exceed 4000 characters.");
    }
}

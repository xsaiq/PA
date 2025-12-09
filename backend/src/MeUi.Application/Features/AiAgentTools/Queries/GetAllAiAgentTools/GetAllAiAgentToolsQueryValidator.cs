using FluentValidation;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAllAiAgentTools;

public class GetAllAiAgentToolsQueryValidator : AbstractValidator<GetAllAiAgentToolsQuery>
{
    public GetAllAiAgentToolsQueryValidator()
    {
        RuleFor(x => x.ToolType)
            .Must(type => string.IsNullOrEmpty(type) ||
                         new[] { "database_query", "threat_analysis", "report_generation", "incident_creation" }.Contains(type))
            .When(x => !string.IsNullOrEmpty(x.ToolType))
            .WithMessage("Tool type must be one of: database_query, threat_analysis, report_generation, incident_creation.");
    }
}

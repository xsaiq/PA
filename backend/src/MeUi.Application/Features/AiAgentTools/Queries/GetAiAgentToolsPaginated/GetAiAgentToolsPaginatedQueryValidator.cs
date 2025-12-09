using FluentValidation;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolsPaginated;

public class GetAiAgentToolsPaginatedQueryValidator : AbstractValidator<GetAiAgentToolsPaginatedQuery>
{
    public GetAiAgentToolsPaginatedQueryValidator()
    {
        // Include base validation rules
        Include(new BasePaginatedQueryValidator<AiAgentToolDto>());

        // Additional validations specific to AI agent tool queries
        RuleFor(x => x.ToolType)
            .Must(type => string.IsNullOrEmpty(type) ||
                         new[] { "database_query", "threat_analysis", "report_generation", "incident_creation" }.Contains(type))
            .When(x => !string.IsNullOrEmpty(x.ToolType))
            .WithMessage("Tool type must be one of: database_query, threat_analysis, report_generation, incident_creation.");
    }
}

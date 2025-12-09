using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptsPaginated;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class GetAiAgentSystemPromptsEndpoint : BaseAuthorizedEndpoint<GetAiAgentSystemPromptsPaginatedQuery, PaginatedDto<AiAgentSystemPromptDto>, GetAiAgentSystemPromptsEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-system-prompts");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Get paginated list of AI agent system prompts with filtering and search capabilities"));
    }

    public override async Task HandleAuthorizedAsync(GetAiAgentSystemPromptsPaginatedQuery req, Guid userId, CancellationToken ct)
    {
        PaginatedDto<AiAgentSystemPromptDto> result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent System Prompts retrieved successfully", ct);
    }
}

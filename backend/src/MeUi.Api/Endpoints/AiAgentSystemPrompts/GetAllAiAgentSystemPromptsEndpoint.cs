using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAllAiAgentSystemPrompts;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class GetAllAiAgentSystemPromptsEndpoint : BaseAuthorizedEndpoint<GetAllAiAgentSystemPromptsQuery, IEnumerable<AiAgentSystemPromptDto>, GetAllAiAgentSystemPromptsEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-system-prompts/all");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Get all AI agent system prompts with optional filtering"));
    }

    public override async Task HandleAuthorizedAsync(GetAllAiAgentSystemPromptsQuery req, Guid userId, CancellationToken ct)
    {
        IEnumerable<AiAgentSystemPromptDto> prompts = await Mediator.Send(req, ct);
        await SendSuccessAsync(prompts, "AI Agent System Prompts retrieved successfully", ct);
    }
}

using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptById;
using MeUi.Application.Exceptions;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class GetAiAgentSystemPromptByIdEndpoint : BaseAuthorizedEndpoint<GetAiAgentSystemPromptByIdQuery, AiAgentSystemPromptDto, GetAiAgentSystemPromptByIdEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-system-prompts/{Id}");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Get AI agent system prompt by ID"));
    }

    public override async Task HandleAuthorizedAsync(GetAiAgentSystemPromptByIdQuery req, Guid userId, CancellationToken ct)
    {
        AiAgentSystemPromptDto prompt = await Mediator.Send(req, ct) ??
            throw new NotFoundException($"AI Agent System Prompt with ID {req.Id} not found.");

        await SendSuccessAsync(prompt, "AI Agent System Prompt retrieved successfully", ct);
    }
}

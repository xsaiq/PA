using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Commands.UpdateAiAgentSystemPrompt;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class UpdateAiAgentSystemPromptEndpoint : BaseAuthorizedEndpoint<UpdateAiAgentSystemPromptCommand, Guid, UpdateAiAgentSystemPromptEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "UPDATE:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Put("api/v1/ai-agent-system-prompts/{Id}");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Update an existing AI agent system prompt"));
    }

    public override async Task HandleAuthorizedAsync(UpdateAiAgentSystemPromptCommand req, Guid userId, CancellationToken ct)
    {
        Guid result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent System Prompt updated successfully", ct);
    }
}

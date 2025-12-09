using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Commands.DeleteAiAgentSystemPrompt;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class DeleteAiAgentSystemPromptEndpoint : BaseAuthorizedEndpoint<DeleteAiAgentSystemPromptCommand, Guid, DeleteAiAgentSystemPromptEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "DELETE:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Delete("api/v1/ai-agent-system-prompts/{Id}");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Delete an AI agent system prompt"));
    }

    public override async Task HandleAuthorizedAsync(DeleteAiAgentSystemPromptCommand req, Guid userId, CancellationToken ct)
    {
        Guid result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent System Prompt deleted successfully", ct);
    }
}

using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentSystemPrompts.Commands.CreateAiAgentSystemPrompt;

namespace MeUi.Api.Endpoints.AiAgentSystemPrompts;

public class CreateAiAgentSystemPromptEndpoint : BaseAuthorizedEndpoint<CreateAiAgentSystemPromptCommand, Guid, CreateAiAgentSystemPromptEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "CREATE:AI_AGENT_SYSTEM_PROMPT";

    public override void ConfigureEndpoint()
    {
        Post("api/v1/ai-agent-system-prompts");
        Description(x => x.WithTags("AI Agent System Prompts").WithSummary("Create a new AI agent system prompt"));
    }

    public override async Task HandleAuthorizedAsync(CreateAiAgentSystemPromptCommand req, Guid userId, CancellationToken ct)
    {
        Guid createdPromptId = await Mediator.Send(req, ct);
        await SendSuccessAsync(createdPromptId, "AI Agent System Prompt created successfully", ct);
    }
}

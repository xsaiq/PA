using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Commands.CreateAiAgentTool;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class CreateAiAgentToolEndpoint : BaseAuthorizedEndpoint<CreateAiAgentToolCommand, Guid, CreateAiAgentToolEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "CREATE:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Post("api/v1/ai-agent-tools");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Create a new AI agent tool"));
    }

    public override async Task HandleAuthorizedAsync(CreateAiAgentToolCommand req, Guid userId, CancellationToken ct)
    {
        Guid createdToolId = await Mediator.Send(req, ct);
        await SendSuccessAsync(createdToolId, "AI Agent Tool created successfully", ct);
    }
}

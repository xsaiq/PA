using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Commands.UpdateAiAgentTool;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class UpdateAiAgentToolEndpoint : BaseAuthorizedEndpoint<UpdateAiAgentToolCommand, Guid, UpdateAiAgentToolEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "UPDATE:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Put("api/v1/ai-agent-tools/{Id}");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Update an existing AI agent tool"));
    }

    public override async Task HandleAuthorizedAsync(UpdateAiAgentToolCommand req, Guid userId, CancellationToken ct)
    {
        Guid result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent Tool updated successfully", ct);
    }
}

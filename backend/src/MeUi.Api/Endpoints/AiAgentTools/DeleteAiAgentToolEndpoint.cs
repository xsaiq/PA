using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Commands.DeleteAiAgentTool;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class DeleteAiAgentToolEndpoint : BaseAuthorizedEndpoint<DeleteAiAgentToolCommand, Guid, DeleteAiAgentToolEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "DELETE:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Delete("api/v1/ai-agent-tools/{Id}");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Delete an AI agent tool"));
    }

    public override async Task HandleAuthorizedAsync(DeleteAiAgentToolCommand req, Guid userId, CancellationToken ct)
    {
        Guid result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent Tool deleted successfully", ct);
    }
}

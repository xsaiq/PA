using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Queries.GetAllAiAgentTools;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class GetAllAiAgentToolsEndpoint : BaseAuthorizedEndpoint<GetAllAiAgentToolsQuery, IEnumerable<AiAgentToolDto>, GetAllAiAgentToolsEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-tools/all");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Get all AI agent tools with optional filtering"));
    }

    public override async Task HandleAuthorizedAsync(GetAllAiAgentToolsQuery req, Guid userId, CancellationToken ct)
    {
        IEnumerable<AiAgentToolDto> tools = await Mediator.Send(req, ct);
        await SendSuccessAsync(tools, "AI Agent Tools retrieved successfully", ct);
    }
}

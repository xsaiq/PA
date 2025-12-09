using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolsPaginated;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class GetAiAgentToolsEndpoint : BaseAuthorizedEndpoint<GetAiAgentToolsPaginatedQuery, PaginatedDto<AiAgentToolDto>, GetAiAgentToolsEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-tools");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Get paginated list of AI agent tools with filtering and search capabilities"));
    }

    public override async Task HandleAuthorizedAsync(GetAiAgentToolsPaginatedQuery req, Guid userId, CancellationToken ct)
    {
        PaginatedDto<AiAgentToolDto> result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "AI Agent Tools retrieved successfully", ct);
    }
}

using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.AiAgent.Queries.GetAiSessionsPaginated;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgent;

public class GetAiSessionsPaginatedEndpoint : BaseAuthorizedEndpoint<GetAiSessionsPaginatedRequest, PaginatedDto<AiAgentSessionDto>, GetAiSessionsPaginatedEndpoint>, IPermissionProvider
{
    public static string Permission => "READ:AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent/sessions");
        Description(x => x.WithTags("AI Agent")
            .WithSummary("Get paginated list of AI agent sessions")
            .WithDescription("Retrieves a paginated list of AI agent sessions for the authenticated user with optional search and sorting. Requires READ:AI_SESSION permission."));
    }

    public override async Task HandleAuthorizedAsync(GetAiSessionsPaginatedRequest req, Guid userId, CancellationToken ct)
    {
        // Map the request to the query and set the UserId from the authenticated user
        var query = new GetAiSessionsPaginatedQuery
        {
            UserId = userId,
            Page = req.Page,
            PageSize = req.PageSize,
            Search = req.Search,
            SortBy = req.SortBy,
            SortDirection = req.SortDirection
        };

        PaginatedDto<AiAgentSessionDto> sessions = await Mediator.Send(query, ct);
        await SendSuccessAsync(sessions, $"Retrieved {sessions.Items.Count()} AI agent sessions successfully", ct);
    }
}

using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.AiAgent.Queries.GetAiSession;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgent;

public class GetAiSessionEndpoint : BaseAuthorizedEndpoint<GetAiSessionRequest, AiAgentSessionDto, GetAiSessionEndpoint>, IPermissionProvider
{
    public static string Permission => "READ:AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent/sessions/{sessionId}");
        Description(x => x.WithTags("AI Agent").WithSummary("Get AI agent session information without chat messages"));
    }

    public override async Task HandleAuthorizedAsync(GetAiSessionRequest req, Guid userId, CancellationToken ct)
    {
        var query = new GetAiSessionQuery
        {
            UserId = userId,
            SessionId = req.SessionId
        };

        AiAgentSessionDto result = await Mediator.Send(query, ct);
        await SendSuccessAsync(result, "AI session retrieved successfully", ct);
    }
}

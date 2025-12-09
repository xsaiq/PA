using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.AiAgent.Queries.GetAiSessionMessages;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgent;

public class GetAiSessionMessagesEndpoint : BaseAuthorizedEndpoint<GetAiSessionMessagesRequest, AiAgentSessionWithMessagesDto, GetAiSessionMessagesEndpoint>, IPermissionProvider
{
    public static string Permission => "READ:AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent/sessions/{sessionId}/messages");
        Description(x => x.WithTags("AI Agent").WithSummary("Get existing conversation messages from an AI agent session"));
    }

    public override async Task HandleAuthorizedAsync(GetAiSessionMessagesRequest req, Guid userId, CancellationToken ct)
    {
        var query = new GetAiSessionMessagesQuery
        {
            UserId = userId,
            SessionId = req.SessionId
        };

        AiAgentSessionWithMessagesDto result = await Mediator.Send(query, ct);
        await SendSuccessAsync(result, "AI session messages retrieved successfully", ct);
    }
}

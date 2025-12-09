using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionMessages;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.TenantAiAgent;

public class GetTenantAiSessionMessagesEndpoint : BaseTenantAuthorizedEndpoint<GetTenantAiSessionMessagesQuery, AiAgentSessionWithMessagesDto, GetTenantAiSessionMessagesEndpoint>, ITenantPermissionProvider, IPermissionProvider
{
    public static string TenantPermission => "READ:AI_SESSION";
    public static string Permission => "READ:TENANT_AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/tenants/{tenantId}/ai-agent/sessions/{sessionId}/messages");
        Description(x => x.WithTags("Tenant AI Agent").WithSummary("Get existing conversation messages from a tenant AI agent session"));
    }

    protected override async Task HandleAuthorizedAsync(GetTenantAiSessionMessagesQuery req, Guid userId, CancellationToken ct)
    {
        req.UserId = userId;

        AiAgentSessionWithMessagesDto result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "Tenant AI session messages retrieved successfully", ct);
    }
}

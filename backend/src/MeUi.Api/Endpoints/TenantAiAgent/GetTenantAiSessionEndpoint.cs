using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSession;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.TenantAiAgent;

public class GetTenantAiSessionEndpoint : BaseTenantAuthorizedEndpoint<GetTenantAiSessionQuery, AiAgentSessionDto, GetTenantAiSessionEndpoint>, ITenantPermissionProvider, IPermissionProvider
{
    public static string TenantPermission => "READ:AI_SESSION";
    public static string Permission => "READ:TENANT_AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/tenants/{tenantId}/ai-agent/sessions/{sessionId}");
        Description(x => x.WithTags("Tenant AI Agent").WithSummary("Get tenant AI agent session information without chat messages"));
    }

    protected override async Task HandleAuthorizedAsync(GetTenantAiSessionQuery req, Guid userId, CancellationToken ct)
    {
        req.UserId = userId;

        AiAgentSessionDto result = await Mediator.Send(req, ct);
        await SendSuccessAsync(result, "Tenant AI session retrieved successfully", ct);
    }
}

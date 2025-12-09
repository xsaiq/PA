using MeUi.Api.Endpoints;
using MeUi.Api.Models;
using MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionsPaginated;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.TenantAiAgent;

public class GetTenantAiSessionsPaginatedEndpoint : BaseTenantAuthorizedEndpoint<GetTenantAiSessionsPaginatedQuery, PaginatedDto<AiAgentSessionDto>, GetTenantAiSessionsPaginatedEndpoint>, ITenantPermissionProvider, IPermissionProvider
{
    public static string TenantPermission => "READ:AI_SESSION";
    public static string Permission => "READ:TENANT_AI_SESSION";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/tenants/{tenantId}/ai-agent/sessions");
        Description(x => x.WithTags("Tenant AI Agent")
            .WithSummary("Get paginated list of tenant AI agent sessions")
            .WithDescription("Retrieves a paginated list of AI agent sessions for the authenticated user within a specific tenant with optional search and sorting. Requires READ:TENANT_AI_SESSION permission."));
    }

    protected override async Task HandleAuthorizedAsync(GetTenantAiSessionsPaginatedQuery req, Guid userId, CancellationToken ct)
    {
        req.UserId = userId;

        PaginatedDto<AiAgentSessionDto> sessions = await Mediator.Send(req, ct);
        await SendSuccessAsync(sessions, $"Retrieved {sessions.Items.Count()} tenant AI agent sessions successfully", ct);
    }
}

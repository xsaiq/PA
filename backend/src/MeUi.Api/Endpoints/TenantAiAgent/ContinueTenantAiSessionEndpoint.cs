using FastEndpoints;
using MediatR;
using MeUi.Api.Models;
using MeUi.Application.Exceptions;
using MeUi.Application.Features.TenantAiAgent.Commands.ContinueTenantAiSessionCommand;
using MeUi.Application.Features.Authorization.Queries.CheckTenantPermission;
using MeUi.Application.Features.Authorization.Queries.CheckPermission;
using MeUi.Application.Interfaces;
using Microsoft.Extensions.AI;
using System.Runtime.CompilerServices;

namespace MeUi.Api.Endpoints.TenantAiAgent;

public class ContinueTenantAiSessionEndpoint : Endpoint<ContinueTenantAiSessionRequest>, ITenantPermissionProvider, IPermissionProvider
{
    public IMediator Mediator { get; set; }

    public static string TenantPermission => "UPDATE:AI_SESSION";
    public static string Permission => "UPDATE:TENANT_AI_SESSION";

    public override void Configure()
    {
        DontCatchExceptions();
        Post("api/v1/tenants/{tenantId}/ai-agent/sessions/{sessionId}/continue");
        Description(x => x.WithTags("Tenant AI Agent").WithSummary("Continue an existing tenant AI agent session with a new message"));
    }

    public async Task HandleAuthorizedAsync(ContinueTenantAiSessionRequest request, Guid userId, CancellationToken ct)
    {
        var req = new ContinueTenantAiSessionCommand
        {
            UserId = userId,
            TenantId = request.TenantId,
            SessionId = request.SessionId,
            Message = request.Message
        };

        IAsyncEnumerable<ChatResponseUpdate> stream = await Mediator.Send(req, ct);
        await Send.EventStreamAsync("messageStream", GetStream(stream, ct), ct);
    }

    private static async IAsyncEnumerable<object> GetStream(IAsyncEnumerable<ChatResponseUpdate> stream, [EnumeratorCancellation] CancellationToken ct)
    {
        await foreach (ChatResponseUpdate update in stream.WithCancellation(ct))
        {
            yield return update;
        }
    }

    protected Guid GetUserId()
    {
        string? userIdClaim = User.FindFirst("sub")?.Value;
        if (string.IsNullOrWhiteSpace(userIdClaim) || !Guid.TryParse(userIdClaim, out Guid userId))
        {
            throw new UnauthorizedException("User is not authenticated");
        }
        return userId;
    }

    private Guid? GetTenantIdFromClaim()
    {
        string? claim = User.FindFirst("tenant_id")?.Value;
        if (string.IsNullOrWhiteSpace(claim) || !Guid.TryParse(claim, out Guid id))
        {
            return null;
        }
        return id;
    }

    public override async Task HandleAsync(ContinueTenantAiSessionRequest req, CancellationToken ct)
    {
        Guid userId = GetUserId();
        string permission = TenantPermission;
        bool allowed = req.TenantId == GetTenantIdFromClaim() && await Mediator.Send(new CheckTenantPermissionQuery(userId, permission, req.TenantId), ct);

        if (!allowed)
        {
            permission = Permission;
            allowed = await Mediator.Send(new CheckPermissionQuery(userId, permission), ct);
        }

        if (!allowed)
        {
            throw new ForbiddenException($"Missing permission: {permission}");
        }

        await HandleAuthorizedAsync(req, userId, ct);
    }
}

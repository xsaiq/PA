using FastEndpoints;
using MediatR;
using MeUi.Api.Models;
using MeUi.Application.Exceptions;
using MeUi.Application.Features.TenantAiAgent.Commands.StartTenantAiSessionCommand;
using MeUi.Application.Features.Authorization.Queries.CheckTenantPermission;
using MeUi.Application.Features.Authorization.Queries.CheckPermission;
using MeUi.Application.Interfaces;
using Microsoft.Extensions.AI;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;

namespace MeUi.Api.Endpoints.TenantAiAgent;

public class StartTenantAiSessionEndpoint : Endpoint<StartTenantAiSessionRequest>, ITenantPermissionProvider, IPermissionProvider
{
    public IMediator Mediator { get; set; }

    public static string TenantPermission => "CREATE:AI_SESSION";
    public static string Permission => "CREATE:TENANT_AI_SESSION";

    public override void Configure()
    {
        DontCatchExceptions();
        Post("api/v1/tenants/{tenantId}/ai-agent/sessions");
        Description(x => x.WithTags("Tenant AI Agent").WithSummary("Start a new tenant AI agent session with automatic system prompt selection"));
    }

    public async Task HandleAuthorizedAsync(StartTenantAiSessionRequest request, Guid userId, CancellationToken ct)
    {
        var req = new StartTenantAiSessionCommand
        {
            UserId = userId,
            TenantId = request.TenantId,
            SessionId = request.SessionId,
            FirstChatMessage = request.FirstChatMessage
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
        string? sub = User.FindFirst("sub")?.Value;
        if (string.IsNullOrWhiteSpace(sub) || !Guid.TryParse(sub, out Guid id))
        {
            throw new UnauthorizedException("User is not authenticated");
        }
        return id;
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

    public override async Task HandleAsync(StartTenantAiSessionRequest req, CancellationToken ct)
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

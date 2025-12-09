using FastEndpoints;
using MediatR;
using MeUi.Api.Models;
using MeUi.Application.Exceptions;
using MeUi.Application.Features.AiAgent.Commands.ContinueAiSessionCommand;
using MeUi.Application.Features.Authorization.Queries.CheckPermission;
using MeUi.Application.Interfaces;
using Microsoft.Extensions.AI;
using System.Runtime.CompilerServices;

namespace MeUi.Api.Endpoints.AiAgent;

public class ContinueAiSessionEndpoint : Endpoint<ContinueAiSessionRequest>, IPermissionProvider
{
    public IMediator Mediator { get; set; }

    public static string Permission => "UPDATE:AI_SESSION";

    public override void Configure()
    {
        DontCatchExceptions();
        Post("api/v1/ai-agent/sessions/{sessionId}/continue");
        Description(x => x.WithTags("AI Agent").WithSummary("Continue an existing AI agent session with a new message"));
    }

    public async Task HandleAuthorizedAsync(ContinueAiSessionRequest request, Guid userId, CancellationToken ct)
    {
        var req = new ContinueAiSessionCommand
        {
            UserId = userId,
            SessionId = request.SessionId,
            Message = request.Message
        };

        IAsyncEnumerable<ChatResponseUpdate> stream = await Mediator.Send(req, ct);
        // await Send.OkAsync(GetStream(stream, ct));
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

    public override async Task HandleAsync(ContinueAiSessionRequest req, CancellationToken ct)
    {
        Guid userId = GetUserId();
        bool allowed = await Mediator.Send(new CheckPermissionQuery(userId, Permission), ct);
        if (!allowed)
        {
            throw new ForbiddenException($"Missing permission: {Permission}");
        }
        await HandleAuthorizedAsync(req, userId, ct);
    }
}

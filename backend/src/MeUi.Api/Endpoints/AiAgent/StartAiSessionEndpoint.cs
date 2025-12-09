using FastEndpoints;
using MediatR;
using MeUi.Api.Models;
using MeUi.Application.Exceptions;
using MeUi.Application.Features.AiAgent.Commands.StartAiSessionCommand;
using MeUi.Application.Features.Authorization.Queries.CheckPermission;
using MeUi.Application.Interfaces;
using Microsoft.Extensions.AI;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;

namespace MeUi.Api.Endpoints.AiAgent;

public class StartAiSessionEndpoint : Endpoint<StartAiSessionRequest>, IPermissionProvider
{
    public IMediator Mediator { get; set; }

    public static string Permission => "CREATE:AI_SESSION";

    public override void Configure()
    {
        DontCatchExceptions();
        Post("api/v1/ai-agent/sessions");
        Description(x => x.WithTags("AI Agent").WithSummary("Start a new AI agent session with automatic system prompt selection"));
    }

    public async Task HandleAuthorizedAsync(StartAiSessionRequest request, Guid userId, CancellationToken ct)
    {
        var req = new StartAiSessionCommand
        {
            UserId = userId,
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

    public override async Task HandleAsync(StartAiSessionRequest req, CancellationToken ct)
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

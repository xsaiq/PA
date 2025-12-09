using MeUi.Api.Endpoints;
using MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolById;
using MeUi.Application.Exceptions;
using MeUi.Application.Models;

namespace MeUi.Api.Endpoints.AiAgentTools;

public class GetAiAgentToolByIdEndpoint : BaseAuthorizedEndpoint<GetAiAgentToolByIdQuery, AiAgentToolDto, GetAiAgentToolByIdEndpoint>, MeUi.Application.Interfaces.IPermissionProvider
{
    public static string Permission => "READ:AI_AGENT_TOOL";

    public override void ConfigureEndpoint()
    {
        Get("api/v1/ai-agent-tools/{Id}");
        Description(x => x.WithTags("AI Agent Tools").WithSummary("Get AI agent tool by ID"));
    }

    public override async Task HandleAuthorizedAsync(GetAiAgentToolByIdQuery req, Guid userId, CancellationToken ct)
    {
        AiAgentToolDto tool = await Mediator.Send(req, ct) ??
            throw new NotFoundException($"AI Agent Tool with ID {req.Id} not found.");

        await SendSuccessAsync(tool, "AI Agent Tool retrieved successfully", ct);
    }
}

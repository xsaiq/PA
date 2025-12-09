using MediatR;

namespace MeUi.Application.Features.AiAgentTools.Commands.DeleteAiAgentTool;

public record DeleteAiAgentToolCommand : IRequest<Guid>
{
    public Guid Id { get; set; }
}

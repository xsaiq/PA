using MediatR;
using MeUi.Application.Models;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolById;

public record GetAiAgentToolByIdQuery : IRequest<AiAgentToolDto?>
{
    public Guid Id { get; set; }
}

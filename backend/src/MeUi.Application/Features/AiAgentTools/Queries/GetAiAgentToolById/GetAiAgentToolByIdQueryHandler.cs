using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolById;

public class GetAiAgentToolByIdQueryHandler : IRequestHandler<GetAiAgentToolByIdQuery, AiAgentToolDto?>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;

    public GetAiAgentToolByIdQueryHandler(
        IRepository<AiAgentTool> aiAgentToolRepository)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
    }

    public async Task<AiAgentToolDto?> Handle(GetAiAgentToolByIdQuery request, CancellationToken ct)
    {
        AiAgentTool? aiAgentTool = await _aiAgentToolRepository.GetByIdAsync(request.Id, ct);

        return aiAgentTool == null ? null : aiAgentTool.Adapt<AiAgentToolDto>();
    }
}

using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using System.Linq.Expressions;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAllAiAgentTools;

public class GetAllAiAgentToolsQueryHandler : IRequestHandler<GetAllAiAgentToolsQuery, IEnumerable<AiAgentToolDto>>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;

    public GetAllAiAgentToolsQueryHandler(
        IRepository<AiAgentTool> aiAgentToolRepository)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
    }

    public async Task<IEnumerable<AiAgentToolDto>> Handle(GetAllAiAgentToolsQuery request, CancellationToken ct)
    {
        Expression<Func<AiAgentTool, bool>> predicate = t => true;

        if (!string.IsNullOrEmpty(request.ToolType))
        {
            string toolType = request.ToolType;
            predicate = predicate.And(t => t.ToolType == toolType);
        }

        if (request.IsActive.HasValue)
        {
            bool isActive = request.IsActive.Value;
            predicate = predicate.And(t => t.IsActive == isActive);
        }

        IEnumerable<AiAgentTool> aiAgentTools = await _aiAgentToolRepository.FindAsync(predicate, ct);

        return aiAgentTools.Adapt<IEnumerable<AiAgentToolDto>>();
    }
}

using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using System.Linq.Expressions;

namespace MeUi.Application.Features.AiAgentTools.Queries.GetAiAgentToolsPaginated;

public class GetAiAgentToolsPaginatedQueryHandler : IRequestHandler<GetAiAgentToolsPaginatedQuery, PaginatedDto<AiAgentToolDto>>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;

    public GetAiAgentToolsPaginatedQueryHandler(
        IRepository<AiAgentTool> aiAgentToolRepository)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
    }

    public async Task<PaginatedDto<AiAgentToolDto>> Handle(GetAiAgentToolsPaginatedQuery request, CancellationToken ct)
    {
        Expression<Func<AiAgentTool, bool>> predicate = t => true;

        if (!string.IsNullOrEmpty(request.Search))
        {
            string search = request.Search;
            Expression<Func<AiAgentTool, bool>> searchPredicate = t =>
                t.Name.Contains(search) ||
                (t.Description != null && t.Description.Contains(search)) ||
                t.FunctionName.Contains(search);
            predicate = predicate.And(searchPredicate);
        }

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

        Expression<Func<AiAgentTool, object>> orderBy = request.SortBy?.ToLower() switch
        {
            "name" => t => t.Name,
            "tooltype" => t => t.ToolType,
            "functionname" => t => t.FunctionName,
            "isactive" => t => t.IsActive,
            "createdat" => t => t.CreatedAt,
            "updatedat" => t => (object)(t.UpdatedAt == null ? DateTime.MinValue : t.UpdatedAt),
            _ => t => t.Name
        };

        (IEnumerable<AiAgentTool> Items, int TotalCount) result = await _aiAgentToolRepository.GetPaginatedAsync(
            predicate: predicate,
            orderBy: orderBy,
            orderByDescending: request.IsDescending,
            skip: (request.ValidatedPage - 1) * request.ValidatedPageSize,
            take: request.ValidatedPageSize,
            ct: ct);

        IEnumerable<AiAgentToolDto> aiAgentToolDtos = result.Items.Adapt<IEnumerable<AiAgentToolDto>>();

        return new PaginatedDto<AiAgentToolDto>
        {
            Items = aiAgentToolDtos,
            Page = request.ValidatedPage,
            PageSize = request.ValidatedPageSize,
            TotalItems = result.TotalCount,
            TotalPages = (int)Math.Ceiling((double)result.TotalCount / request.ValidatedPageSize)
        };
    }
}

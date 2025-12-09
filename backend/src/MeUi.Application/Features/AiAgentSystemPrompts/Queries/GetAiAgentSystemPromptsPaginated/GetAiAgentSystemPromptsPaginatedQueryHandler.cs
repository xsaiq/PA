using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using System.Linq.Expressions;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptsPaginated;

public class GetAiAgentSystemPromptsPaginatedQueryHandler : IRequestHandler<GetAiAgentSystemPromptsPaginatedQuery, PaginatedDto<AiAgentSystemPromptDto>>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;

    public GetAiAgentSystemPromptsPaginatedQueryHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
    }

    public async Task<PaginatedDto<AiAgentSystemPromptDto>> Handle(GetAiAgentSystemPromptsPaginatedQuery request, CancellationToken ct)
    {
        Expression<Func<AiAgentSystemPrompt, bool>> predicate = p => true;

        if (!string.IsNullOrEmpty(request.Search))
        {
            string search = request.Search;
            Expression<Func<AiAgentSystemPrompt, bool>> searchPredicate = p =>
                p.Name.Contains(search) ||
                p.Content.Contains(search);
            predicate = predicate.And(searchPredicate);
        }

        if (request.IsDefault.HasValue)
        {
            bool isDefault = request.IsDefault.Value;
            predicate = predicate.And(p => p.IsDefault == isDefault);
        }

        if (request.IsActive.HasValue)
        {
            bool isActive = request.IsActive.Value;
            predicate = predicate.And(p => p.IsActive == isActive);
        }

        Expression<Func<AiAgentSystemPrompt, object>> orderBy = request.SortBy?.ToLower() switch
        {
            "name" => p => p.Name,
            "isdefault" => p => p.IsDefault,
            "isactive" => p => p.IsActive,
            "createdat" => p => p.CreatedAt,
            "updatedat" => p => (object)(p.UpdatedAt == null ? DateTime.MinValue : p.UpdatedAt),
            _ => p => p.Name
        };

        (IEnumerable<AiAgentSystemPrompt> Items, int TotalCount) result = await _aiAgentSystemPromptRepository.GetPaginatedAsync(
            predicate: predicate,
            orderBy: orderBy,
            orderByDescending: request.IsDescending,
            skip: (request.ValidatedPage - 1) * request.ValidatedPageSize,
            take: request.ValidatedPageSize,
            ct: ct);

        IEnumerable<AiAgentSystemPromptDto> aiAgentSystemPromptDtos = result.Items.Adapt<IEnumerable<AiAgentSystemPromptDto>>();

        return new PaginatedDto<AiAgentSystemPromptDto>
        {
            Items = aiAgentSystemPromptDtos,
            Page = request.ValidatedPage,
            PageSize = request.ValidatedPageSize,
            TotalItems = result.TotalCount,
            TotalPages = (int)Math.Ceiling((double)result.TotalCount / request.ValidatedPageSize)
        };
    }
}

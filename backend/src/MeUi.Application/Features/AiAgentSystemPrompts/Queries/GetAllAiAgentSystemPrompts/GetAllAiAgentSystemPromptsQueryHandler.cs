using Mapster;
using MediatR;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using System.Linq.Expressions;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAllAiAgentSystemPrompts;

public class GetAllAiAgentSystemPromptsQueryHandler : IRequestHandler<GetAllAiAgentSystemPromptsQuery, IEnumerable<AiAgentSystemPromptDto>>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;

    public GetAllAiAgentSystemPromptsQueryHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
    }

    public async Task<IEnumerable<AiAgentSystemPromptDto>> Handle(GetAllAiAgentSystemPromptsQuery request, CancellationToken ct)
    {
        Expression<Func<AiAgentSystemPrompt, bool>> predicate = p => true;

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

        IEnumerable<AiAgentSystemPrompt> aiAgentSystemPrompts = await _aiAgentSystemPromptRepository.FindAsync(predicate, ct);

        return aiAgentSystemPrompts.Adapt<IEnumerable<AiAgentSystemPromptDto>>();
    }
}

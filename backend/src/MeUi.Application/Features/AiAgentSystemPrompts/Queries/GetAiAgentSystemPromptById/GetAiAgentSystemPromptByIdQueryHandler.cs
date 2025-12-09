using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Queries.GetAiAgentSystemPromptById;

public class GetAiAgentSystemPromptByIdQueryHandler : IRequestHandler<GetAiAgentSystemPromptByIdQuery, AiAgentSystemPromptDto>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;

    public GetAiAgentSystemPromptByIdQueryHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
    }

    public async Task<AiAgentSystemPromptDto> Handle(GetAiAgentSystemPromptByIdQuery request, CancellationToken ct)
    {
        AiAgentSystemPrompt? aiAgentSystemPrompt = await _aiAgentSystemPromptRepository.GetByIdAsync(request.Id, ct) ??
            throw new NotFoundException("AI Agent System Prompt not found.");

        return aiAgentSystemPrompt.Adapt<AiAgentSystemPromptDto>();
    }
}

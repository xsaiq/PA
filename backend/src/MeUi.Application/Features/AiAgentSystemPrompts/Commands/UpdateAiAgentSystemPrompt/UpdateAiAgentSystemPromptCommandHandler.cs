using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.UpdateAiAgentSystemPrompt;

public class UpdateAiAgentSystemPromptCommandHandler : IRequestHandler<UpdateAiAgentSystemPromptCommand, Guid>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateAiAgentSystemPromptCommandHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(UpdateAiAgentSystemPromptCommand request, CancellationToken ct)
    {
        AiAgentSystemPrompt? aiAgentSystemPrompt = await _aiAgentSystemPromptRepository.GetByIdAsync(request.Id, ct) ??
            throw new NotFoundException("AI Agent System Prompt not found.");


        if (await _aiAgentSystemPromptRepository.ExistsAsync(p => p.Name == request.Name && p.Id != request.Id, ct))
        {
            throw new BadRequestException("AI Agent System Prompt with this name already exists.");
        }

        if (request.IsDefault && !aiAgentSystemPrompt.IsDefault)
        {
            IEnumerable<AiAgentSystemPrompt> existingDefaults = await _aiAgentSystemPromptRepository.FindAsync(p => p.IsDefault && p.Id != request.Id, ct);
            foreach (AiAgentSystemPrompt prompt in existingDefaults)
            {
                prompt.IsDefault = false;
            }
        }

        request.Adapt(aiAgentSystemPrompt);
        aiAgentSystemPrompt.UpdatedAt = DateTime.UtcNow;

        await _aiAgentSystemPromptRepository.UpdateAsync(aiAgentSystemPrompt, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentSystemPrompt.Id;
    }
}

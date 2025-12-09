using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.DeleteAiAgentSystemPrompt;

public class DeleteAiAgentSystemPromptCommandHandler : IRequestHandler<DeleteAiAgentSystemPromptCommand, Guid>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteAiAgentSystemPromptCommandHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(DeleteAiAgentSystemPromptCommand request, CancellationToken ct)
    {
        AiAgentSystemPrompt? aiAgentSystemPrompt = await _aiAgentSystemPromptRepository.GetByIdAsync(request.Id, ct) ??
            throw new NotFoundException("AI Agent System Prompt not found.");

        // Prevent deletion of default prompt

        if (aiAgentSystemPrompt.IsDefault)
        {
            throw new BadRequestException("Cannot delete the default system prompt. Please set another prompt as default first.");
        }

        await _aiAgentSystemPromptRepository.DeleteAsync(aiAgentSystemPrompt, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentSystemPrompt.Id;
    }
}

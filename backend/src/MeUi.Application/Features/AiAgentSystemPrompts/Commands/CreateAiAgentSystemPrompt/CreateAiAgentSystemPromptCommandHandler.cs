using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentSystemPrompts.Commands.CreateAiAgentSystemPrompt;

public class CreateAiAgentSystemPromptCommandHandler : IRequestHandler<CreateAiAgentSystemPromptCommand, Guid>
{
    private readonly IRepository<AiAgentSystemPrompt> _aiAgentSystemPromptRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateAiAgentSystemPromptCommandHandler(
        IRepository<AiAgentSystemPrompt> aiAgentSystemPromptRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentSystemPromptRepository = aiAgentSystemPromptRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(CreateAiAgentSystemPromptCommand request, CancellationToken ct)
    {
        // Check for name uniqueness
        if (await _aiAgentSystemPromptRepository.ExistsAsync(p => p.Name == request.Name, ct))
        {
            throw new BadRequestException("AI Agent System Prompt with this name already exists.");
        }

        // If setting as default, unset other defaults
        if (request.IsDefault)
        {
            IEnumerable<AiAgentSystemPrompt> existingDefaults = await _aiAgentSystemPromptRepository.FindAsync(p => p.IsDefault, ct);
            foreach (AiAgentSystemPrompt prompt in existingDefaults)
            {
                prompt.IsDefault = false;
            }
        }

        AiAgentSystemPrompt aiAgentSystemPrompt = request.Adapt<AiAgentSystemPrompt>();

        await _aiAgentSystemPromptRepository.AddAsync(aiAgentSystemPrompt, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentSystemPrompt.Id;
    }
}

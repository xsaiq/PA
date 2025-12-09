using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentTools.Commands.DeleteAiAgentTool;

public class DeleteAiAgentToolCommandHandler : IRequestHandler<DeleteAiAgentToolCommand, Guid>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteAiAgentToolCommandHandler(
        IRepository<AiAgentTool> aiAgentToolRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(DeleteAiAgentToolCommand request, CancellationToken ct)
    {
        AiAgentTool? aiAgentTool = await _aiAgentToolRepository.GetByIdAsync(request.Id, ct);

        if (aiAgentTool == null)
        {
            throw new NotFoundException("AI Agent Tool not found.");
        }

        await _aiAgentToolRepository.DeleteAsync(aiAgentTool, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentTool.Id;
    }
}

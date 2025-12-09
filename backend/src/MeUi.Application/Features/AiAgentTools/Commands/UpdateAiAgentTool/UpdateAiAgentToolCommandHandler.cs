using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentTools.Commands.UpdateAiAgentTool;

public class UpdateAiAgentToolCommandHandler : IRequestHandler<UpdateAiAgentToolCommand, Guid>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateAiAgentToolCommandHandler(
        IRepository<AiAgentTool> aiAgentToolRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(UpdateAiAgentToolCommand request, CancellationToken ct)
    {
        AiAgentTool? aiAgentTool = await _aiAgentToolRepository.GetByIdAsync(request.Id, ct);

        if (aiAgentTool == null)
        {
            throw new NotFoundException("AI Agent Tool not found.");
        }

        // Check for name uniqueness (excluding current tool)
        if (await _aiAgentToolRepository.ExistsAsync(t => t.Name == request.Name && t.Id != request.Id, ct))
        {
            throw new BadRequestException("AI Agent Tool with this name already exists.");
        }

        // Check for function name uniqueness (excluding current tool)
        if (await _aiAgentToolRepository.ExistsAsync(t => t.FunctionName == request.FunctionName && t.Id != request.Id, ct))
        {
            throw new BadRequestException("AI Agent Tool with this function name already exists.");
        }

        request.Adapt(aiAgentTool);
        aiAgentTool.UpdatedAt = DateTime.UtcNow;

        await _aiAgentToolRepository.UpdateAsync(aiAgentTool, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentTool.Id;
    }
}

using Mapster;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.AiAgentTools.Commands.CreateAiAgentTool;

public class CreateAiAgentToolCommandHandler : IRequestHandler<CreateAiAgentToolCommand, Guid>
{
    private readonly IRepository<AiAgentTool> _aiAgentToolRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateAiAgentToolCommandHandler(
        IRepository<AiAgentTool> aiAgentToolRepository,
        IUnitOfWork unitOfWork)
    {
        _aiAgentToolRepository = aiAgentToolRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Guid> Handle(CreateAiAgentToolCommand request, CancellationToken ct)
    {
        if (await _aiAgentToolRepository.ExistsAsync(t => t.Name == request.Name, ct))
        {
            throw new BadRequestException("AI Agent Tool with this name already exists.");
        }

        if (await _aiAgentToolRepository.ExistsAsync(t => t.FunctionName == request.FunctionName, ct))
        {
            throw new BadRequestException("AI Agent Tool with this function name already exists.");
        }

        AiAgentTool aiAgentTool = request.Adapt<AiAgentTool>();

        await _aiAgentToolRepository.AddAsync(aiAgentTool, ct);
        await _unitOfWork.SaveChangesAsync(ct);

        return aiAgentTool.Id;
    }
}

using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Models;
using MeUi.Application.Interfaces;
using MeUi.Domain.Entities;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSession;

public class GetTenantAiSessionQueryHandler : IRequestHandler<GetTenantAiSessionQuery, AiAgentSessionDto>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<TenantUserAiAgentSession> _tenantUserAiAgentSessionRepository;
    private readonly IRepository<TenantUser> _tenantUserRepository;

    public GetTenantAiSessionQueryHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<TenantUserAiAgentSession> tenantUserAiAgentSessionRepository,
        IRepository<TenantUser> tenantUserRepository)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _tenantUserAiAgentSessionRepository = tenantUserAiAgentSessionRepository;
        _tenantUserRepository = tenantUserRepository;
    }

    public async Task<AiAgentSessionDto> Handle(GetTenantAiSessionQuery request, CancellationToken cancellationToken)
    {
        // Verify tenant user exists
        TenantUser tenantUser = await _tenantUserRepository.FirstOrDefaultAsync(
            u => u.Id == request.UserId && u.TenantId == request.TenantId, cancellationToken) ??
            throw new BadRequestException("Tenant user not found.");

        // Verify tenant user session exists
        TenantUserAiAgentSession tenantUserSession = await _tenantUserAiAgentSessionRepository.FirstOrDefaultAsync(
            s => s.TenantUserId == request.UserId && s.AiAgentSessionId == request.SessionId, cancellationToken) ??
            throw new BadRequestException("Tenant user session not found.");

        // Get the AI agent session
        AiAgentSession aiAgentSession = await _aiAgentSessionRepository.FirstOrDefaultAsync(
            s => s.Id == request.SessionId, cancellationToken) ??
            throw new BadRequestException("AI Agent session not found.");

        return new AiAgentSessionDto
        {
            Id = aiAgentSession.Id,
            SessionTitle = aiAgentSession.SessionTitle,
            StartedAt = aiAgentSession.StartedAt,
            LastActivityAt = aiAgentSession.LastActivityAt
        };
    }
}

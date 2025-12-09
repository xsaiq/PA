using System.Text.Json;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Models;
using MeUi.Domain.Entities;
using Microsoft.Extensions.Logging;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionMessages;

public class GetTenantAiSessionMessagesQueryHandler : IRequestHandler<GetTenantAiSessionMessagesQuery, AiAgentSessionWithMessagesDto>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<TenantUserAiAgentSession> _tenantUserAiAgentSessionRepository;
    private readonly IRepository<AiAgentChatSession> _userAiAgentChatSessionRepository;
    private readonly IRepository<TenantUser> _tenantUserRepository;
    private readonly ILogger<GetTenantAiSessionMessagesQueryHandler> _logger;

    public GetTenantAiSessionMessagesQueryHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<TenantUserAiAgentSession> tenantUserAiAgentSessionRepository,
        IRepository<AiAgentChatSession> userAiAgentChatSessionRepository,
        IRepository<TenantUser> tenantUserRepository,
        ILogger<GetTenantAiSessionMessagesQueryHandler> logger)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _tenantUserAiAgentSessionRepository = tenantUserAiAgentSessionRepository;
        _userAiAgentChatSessionRepository = userAiAgentChatSessionRepository;
        _tenantUserRepository = tenantUserRepository;
        _logger = logger;
    }

    public async Task<AiAgentSessionWithMessagesDto> Handle(GetTenantAiSessionMessagesQuery request, CancellationToken cancellationToken)
    {
        TenantUser tenantUser = await _tenantUserRepository.FirstOrDefaultAsync(u => u.Id == request.UserId && u.TenantId == request.TenantId, cancellationToken) ??
            throw new BadRequestException("Tenant user not found.");

        AiAgentSession? session = await _aiAgentSessionRepository.FirstOrDefaultAsync(s => s.Id == request.SessionId, cancellationToken) ??
            throw new BadRequestException("Session not found.");

        bool hasAccess = await _tenantUserAiAgentSessionRepository.ExistsAsync(
            uas => uas.TenantUserId == request.UserId && uas.AiAgentSessionId == request.SessionId, cancellationToken);

        if (!hasAccess)
        {
            throw new ForbiddenException("You don't have access to this session.");
        }

        IEnumerable<AiAgentChatSession> conversationHistory = await _userAiAgentChatSessionRepository.FindAsync(
            cs => cs.SessionId == request.SessionId,
            cancellationToken);

        var orderedHistory = conversationHistory.OrderBy(cs => cs.Order).ToList();

        List<AiAgentChatMessageDto> messages = [];

        foreach (AiAgentChatSession chatSession in orderedHistory)
        {
            if (!string.IsNullOrEmpty(chatSession.Content))
            {
                try
                {
                    JsonElement deserializedContent = JsonSerializer.Deserialize<JsonElement>(chatSession.Content);

                    object messageContent = deserializedContent.ValueKind == JsonValueKind.String
                        ? deserializedContent.GetString() ?? ""
                        : deserializedContent.ValueKind == JsonValueKind.Object
                            ? deserializedContent
                            : deserializedContent.ValueKind == JsonValueKind.Array
                            ? deserializedContent
                            : JsonSerializer.Deserialize<object>(deserializedContent.GetRawText()) ?? "";

                    messages.Add(new AiAgentChatMessageDto
                    {
                        Order = chatSession.Order,
                        Role = chatSession.Role,
                        Content = messageContent,
                        CreatedAt = chatSession.CreatedAt
                    });
                }
                catch (JsonException ex)
                {
                    _logger.LogWarning("Failed to deserialize chat session content: {Error}", ex.Message);

                    messages.Add(new AiAgentChatMessageDto
                    {
                        Order = chatSession.Order,
                        Role = chatSession.Role,
                        Content = chatSession.Content,
                        CreatedAt = chatSession.CreatedAt
                    });
                }
            }
        }

        return new AiAgentSessionWithMessagesDto
        {
            Id = session.Id,
            SessionTitle = session.SessionTitle,
            StartedAt = session.StartedAt,
            LastActivityAt = session.LastActivityAt,
            Messages = messages
        };
    }
}

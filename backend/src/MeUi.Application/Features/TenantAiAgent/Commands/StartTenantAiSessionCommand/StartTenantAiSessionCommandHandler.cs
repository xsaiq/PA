using System.Runtime.CompilerServices;
using System.Text.Json;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Logging;

namespace MeUi.Application.Features.TenantAiAgent.Commands.StartTenantAiSessionCommand;

public class StartTenantAiSessionCommandHandler : IRequestHandler<StartTenantAiSessionCommand, IAsyncEnumerable<ChatResponseUpdate>>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<TenantUserAiAgentSession> _tenantUserAiAgentSessionRepository;
    private readonly IRepository<TenantUser> _tenantUserRepository;
    private readonly IRepository<AiAgentSystemPrompt> _systemPromptRepository;
    private readonly IRepository<AiAgentChatSession> _userAiAgentChatSessionRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IChatClient _chatClient;
    private readonly ILogger<StartTenantAiSessionCommandHandler> _logger;
    private readonly IServiceProvider _serviceProvider;

    public StartTenantAiSessionCommandHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<TenantUserAiAgentSession> tenantUserAiAgentSessionRepository,
        IRepository<TenantUser> tenantUserRepository,
        IRepository<AiAgentSystemPrompt> systemPromptRepository,
        IRepository<AiAgentChatSession> userAiAgentChatSessionRepository,
        IUnitOfWork unitOfWork,
        ILogger<StartTenantAiSessionCommandHandler> logger,
        IServiceProvider serviceProvider,
        IChatClient chatClient)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _tenantUserAiAgentSessionRepository = tenantUserAiAgentSessionRepository;
        _tenantUserRepository = tenantUserRepository;
        _systemPromptRepository = systemPromptRepository;
        _userAiAgentChatSessionRepository = userAiAgentChatSessionRepository;
        _chatClient = chatClient;
        _unitOfWork = unitOfWork;
        _serviceProvider = serviceProvider;
        _logger = logger;
    }

    public Task<IAsyncEnumerable<ChatResponseUpdate>> Handle(StartTenantAiSessionCommand request, CancellationToken ct)
    {
        async IAsyncEnumerable<ChatResponseUpdate> StreamResponses([EnumeratorCancellation] CancellationToken token)
        {
            TenantUser tenantUser = await _tenantUserRepository.FirstOrDefaultAsync(u => u.Id == request.UserId && u.TenantId == request.TenantId, token) ??
                throw new BadRequestException("Tenant user not found.");

            AiAgentSystemPrompt? systemPrompt = (await _systemPromptRepository.FirstOrDefaultAsync(p => p.IsDefault && p.IsActive, token) ??
                            await _systemPromptRepository.FirstOrDefaultAsync(p => p.IsActive, token)) ??
                                    throw new BadRequestException("No active system prompt available.");

            var aiAgentSession = new AiAgentSession
            {
                Id = request.SessionId,
                SessionTitle = await SessionTitleGenerator.GenerateSessionTitleAsync(
                    request.FirstChatMessage,
                    _chatClient,
                    token),
                SystemPrompt = systemPrompt,
                StartedAt = DateTime.UtcNow,
                LastActivityAt = DateTime.UtcNow
            };

            var tenantUserSession = new TenantUserAiAgentSession
            {
                TenantUserId = request.UserId,
                AiAgentSessionId = aiAgentSession.Id,
            };

            var firstChatMessage = new ChatMessage(ChatRole.User, request.FirstChatMessage);

            var userChat = new AiAgentChatSession
            {
                Order = 1,
                SessionId = aiAgentSession.Id,
                Role = ChatRole.User.ToString(),
                Content = JsonSerializer.Serialize(firstChatMessage.Contents.First(), new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                }),
            };

            await _aiAgentSessionRepository.AddAsync(aiAgentSession, token);
            await _tenantUserAiAgentSessionRepository.AddAsync(tenantUserSession, token);
            await _userAiAgentChatSessionRepository.AddAsync(userChat, token);
            await _unitOfWork.SaveChangesAsync(token);

            List<AITool> relevantTools = await TenantToolIntentRouter.GetRelevantToolsAsync(
                request.FirstChatMessage,
                _chatClient,
                _serviceProvider,
                request.UserId,
                request.TenantId,
                token);

            string userInfoJson = ChatStreamingHelper.CreateTenantUserInfoJson(tenantUser);

            IAsyncEnumerable<ChatResponseUpdate> stream = ChatStreamingHelper.GetStreamingResponseAsync(
                _chatClient,
                systemPrompt.Content,
                userInfoJson,
                firstChatMessage,
                relevantTools,
                token);

            await foreach (ChatResponseUpdate update in ChatStreamingHelper.GetAndTrackStreamAsync(stream, async updates =>
            {
                IEnumerable<AiAgentChatSession> aiAgentChatSessions = ChatStreamingHelper.ConvertUpdatesToChatSessions(
                    updates,
                    aiAgentSession.Id);

                await _userAiAgentChatSessionRepository.AddRangeAsync(aiAgentChatSessions, token);
                await _aiAgentSessionRepository.UpdateAsync(aiAgentSession, token);

                await _unitOfWork.SaveChangesAsync(token);
            }, token))
            {
                yield return update;
            }
        }
        return Task.FromResult(StreamResponses(ct));
    }
}

using System.Runtime.CompilerServices;
using System.Text.Json;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Logging;

namespace MeUi.Application.Features.TenantAiAgent.Commands.ContinueTenantAiSessionCommand;

public class ContinueTenantAiSessionCommandHandler : IRequestHandler<ContinueTenantAiSessionCommand, IAsyncEnumerable<ChatResponseUpdate>>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<TenantUserAiAgentSession> _tenantUserAiAgentSessionRepository;
    private readonly IRepository<TenantUser> _tenantUserRepository;
    private readonly IRepository<AiAgentSystemPrompt> _systemPromptRepository;
    private readonly IRepository<AiAgentChatSession> _userAiAgentChatSessionRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IChatClient _chatClient;
    private readonly ILogger<ContinueTenantAiSessionCommandHandler> _logger;
    private readonly IServiceProvider _serviceProvider;

    public ContinueTenantAiSessionCommandHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<TenantUserAiAgentSession> tenantUserAiAgentSessionRepository,
        IRepository<TenantUser> tenantUserRepository,
        IRepository<AiAgentSystemPrompt> systemPromptRepository,
        IRepository<AiAgentChatSession> userAiAgentChatSessionRepository,
        IUnitOfWork unitOfWork,
        ILogger<ContinueTenantAiSessionCommandHandler> logger,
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

    public Task<IAsyncEnumerable<ChatResponseUpdate>> Handle(ContinueTenantAiSessionCommand request, CancellationToken ct)
    {
        async IAsyncEnumerable<ChatResponseUpdate> StreamResponses([EnumeratorCancellation] CancellationToken token)
        {
            TenantUser tenantUser = await _tenantUserRepository.FirstOrDefaultAsync(u => u.Id == request.UserId && u.TenantId == request.TenantId, token) ??
                throw new BadRequestException("Tenant user not found.");

            AiAgentSession? session = await _aiAgentSessionRepository.FirstOrDefaultAsync(s => s.Id == request.SessionId, token) ??
                throw new BadRequestException("Session not found.");

            bool hasAccess = await _tenantUserAiAgentSessionRepository.ExistsAsync(
                uas => uas.TenantUserId == request.UserId && uas.AiAgentSessionId == request.SessionId, token);

            if (!hasAccess)
            {
                throw new ForbiddenException("You don't have access to this session.");
            }

            AiAgentSystemPrompt? currentSystemPrompt = (await _systemPromptRepository.FirstOrDefaultAsync(p => p.IsDefault && p.IsActive, token) ??
                            await _systemPromptRepository.FirstOrDefaultAsync(p => p.IsActive, token)) ??
                                    throw new BadRequestException("No active system prompt available.");

            if (session.SystemPrompt == null || session.SystemPrompt.Id != currentSystemPrompt.Id)
            {
                session.SystemPrompt = currentSystemPrompt;
                await _aiAgentSessionRepository.UpdateAsync(session, token);
            }

            IEnumerable<AiAgentChatSession> conversationHistory = await _userAiAgentChatSessionRepository.FindAsync(
                cs => cs.SessionId == request.SessionId,
                token);

            var orderedHistory = conversationHistory.OrderBy(cs => cs.Order).ToList();

            List<ChatMessage> chatMessages = [];

            chatMessages.Add(new ChatMessage(ChatRole.System,
                $"🚨 CRITICAL SYSTEM OVERRIDE 🚨\n\n**CURRENT DATE AND TIME: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC**\n\nTHIS IS THE ONLY VALID REFERENCE FOR ANY DATE/TIME CALCULATIONS.\nIGNORE ALL OTHER DATE REFERENCES IN ANY SUBSEQUENT SYSTEM MESSAGES.\nWHEN USING TOOLS WITH DATE PARAMETERS, USE THIS DATE AS YOUR ANCHOR POINT.\nFOR 'THIS MONTH' ANALYSIS, USE THE MONTH FROM THIS DATE: {DateTime.UtcNow:yyyy-MM}.\nFOR 'THIS YEAR' ANALYSIS, USE THE YEAR FROM THIS DATE: {DateTime.UtcNow:yyyy}.\n\n🔒 DO NOT USE ANY HARDCODED DATES FROM TRAINING DATA OR OTHER SYSTEM PROMPTS 🔒"));

            chatMessages.Add(new ChatMessage(ChatRole.System, currentSystemPrompt.Content));

            string userInfoJson = ChatStreamingHelper.CreateTenantUserInfoJson(tenantUser);
            chatMessages.Add(new ChatMessage(ChatRole.System, userInfoJson));

            foreach (AiAgentChatSession chatSession in orderedHistory)
            {
                if (!string.IsNullOrEmpty(chatSession.Content))
                {
                    try
                    {
                        JsonElement deserializedContent = JsonSerializer.Deserialize<JsonElement>(chatSession.Content, new JsonSerializerOptions
                        {
                            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                        });

                        if (deserializedContent.ValueKind == JsonValueKind.String)
                        {
                            string text = deserializedContent.GetString() ?? "";
                            if (!string.IsNullOrEmpty(text))
                            {
                                ChatRole role = ParseChatRole(chatSession.Role);
                                chatMessages.Add(new ChatMessage(role, text));
                            }
                        }
                        else if (deserializedContent.ValueKind == JsonValueKind.Object)
                        {
                            if (deserializedContent.TryGetProperty("Text", out JsonElement textElement))
                            {
                                string text = textElement.GetString() ?? "";
                                if (!string.IsNullOrEmpty(text))
                                {
                                    ChatRole role = ParseChatRole(chatSession.Role);
                                    chatMessages.Add(new ChatMessage(role, text));
                                }
                            }
                        }
                    }
                    catch (JsonException ex)
                    {
                        _logger.LogWarning("Failed to deserialize chat session content: {Error}", ex.Message);
                    }
                }
            }

            var newUserMessage = new ChatMessage(ChatRole.User, request.Message);
            chatMessages.Add(newUserMessage);

            var newUserChat = new AiAgentChatSession
            {
                SessionId = request.SessionId,
                Role = ChatRole.User.ToString(),
                Content = JsonSerializer.Serialize(newUserMessage.Contents.First(), new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                }),
                Order = orderedHistory.Count > 0 ? orderedHistory.Max(cs => cs.Order) + 1 : 1
            };


            await _userAiAgentChatSessionRepository.AddAsync(newUserChat, token);

            List<AITool> relevantTools = await TenantToolIntentRouter.GetRelevantToolsAsync(
                request.Message,
                _chatClient,
                _serviceProvider,
                request.UserId,
                request.TenantId,
                token);

            IAsyncEnumerable<ChatResponseUpdate> stream = ChatStreamingHelper.GetStreamingResponseWithHistoryAsync(
                _chatClient,
                chatMessages,
                relevantTools,
                token);

            session.LastActivityAt = DateTime.UtcNow;
            await _aiAgentSessionRepository.UpdateAsync(session, token);
            await _unitOfWork.SaveChangesAsync(token);

            await foreach (ChatResponseUpdate update in ChatStreamingHelper.GetAndTrackStreamAsync(stream, async updates =>
            {
                IEnumerable<AiAgentChatSession> aiAgentChatSessions = ChatStreamingHelper.ConvertUpdatesToChatSessions(
                    updates,
                    request.SessionId,
                    newUserChat.Order + 1);

                await _userAiAgentChatSessionRepository.AddRangeAsync(aiAgentChatSessions, token);
                await _unitOfWork.SaveChangesAsync(token);
            }, token))
            {
                yield return update;
            }
        }

        return Task.FromResult(StreamResponses(ct));
    }

    private static ChatRole ParseChatRole(string roleString)
    {
        if (string.IsNullOrWhiteSpace(roleString))
        {
            return ChatRole.User;
        }

        return roleString.ToLowerInvariant() switch
        {
            "user" => ChatRole.User,
            "assistant" => ChatRole.Assistant,
            "system" => ChatRole.System,
            "tool" => ChatRole.Tool,
            _ => ChatRole.User
        };
    }
}

using System.Runtime.CompilerServices;
using System.Text.Json;
using MediatR;
using MeUi.Application.Exceptions;
using MeUi.Application.Interfaces;
using MeUi.Application.Utilities;
using MeUi.Domain.Entities;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Logging;

namespace MeUi.Application.Features.AiAgent.Commands.StartAiSessionCommand;

public class StartAiSessionCommandHandler : IRequestHandler<StartAiSessionCommand, IAsyncEnumerable<ChatResponseUpdate>>
{
    private readonly IRepository<AiAgentSession> _aiAgentSessionRepository;
    private readonly IRepository<UserAiAgentSession> _userAiAgentSessionRepository;
    private readonly IRepository<User> _userRepository;
    private readonly IRepository<AiAgentSystemPrompt> _systemPromptRepository;
    private readonly IRepository<AiAgentChatSession> _userAiAgentChatSessionRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IChatClient _chatClient;
    private readonly ILogger<StartAiSessionCommandHandler> _logger;
    private readonly IServiceProvider _serviceProvider;

    public StartAiSessionCommandHandler(
        IRepository<AiAgentSession> aiAgentSessionRepository,
        IRepository<UserAiAgentSession> userAiAgentSessionRepository,
        IRepository<User> userRepository,
        IRepository<AiAgentSystemPrompt> systemPromptRepository,
        IRepository<AiAgentChatSession> userAiAgentChatSessionRepository,
        IUnitOfWork unitOfWork,
        ILogger<StartAiSessionCommandHandler> logger,
        IServiceProvider serviceProvider,
        IChatClient chatClient)
    {
        _aiAgentSessionRepository = aiAgentSessionRepository;
        _userAiAgentSessionRepository = userAiAgentSessionRepository;
        _userRepository = userRepository;
        _systemPromptRepository = systemPromptRepository;
        _userAiAgentChatSessionRepository = userAiAgentChatSessionRepository;
        _chatClient = chatClient;
        _unitOfWork = unitOfWork;
        _serviceProvider = serviceProvider;
        _logger = logger;
    }

    public Task<IAsyncEnumerable<ChatResponseUpdate>> Handle(StartAiSessionCommand request, CancellationToken ct)
    {
        async IAsyncEnumerable<ChatResponseUpdate> StreamResponses([EnumeratorCancellation] CancellationToken token)
        {
            User user = await _userRepository.FirstOrDefaultAsync(u => u.Id == request.UserId, token) ??
                throw new BadRequestException("User not found.");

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

            var userSession = new UserAiAgentSession
            {
                UserId = request.UserId,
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
            await _userAiAgentSessionRepository.AddAsync(userSession, token);
            await _userAiAgentChatSessionRepository.AddAsync(userChat, token);
            await _unitOfWork.SaveChangesAsync(token);

            List<AITool> relevantTools = await ToolIntentRouter.GetRelevantToolsAsync(
                request.FirstChatMessage,
                _chatClient,
                _serviceProvider,
                request.UserId,
                token);

            string userInfoJson = ChatStreamingHelper.CreateUserInfoJson(user);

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

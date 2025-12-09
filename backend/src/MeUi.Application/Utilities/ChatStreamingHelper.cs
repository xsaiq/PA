using System.Runtime.CompilerServices;
using System.Text.Json;
using MeUi.Domain.Entities;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Utilities;

public static class ChatStreamingHelper
{
    /// <summary>
    /// Creates a streaming chat response with system prompts, user context, and tools
    /// </summary>
    /// <param name="chatClient">The chat client to use</param>
    /// <param name="systemPrompt">The system prompt content</param>
    /// <param name="userInfo">User information JSON string</param>
    /// <param name="userMessage">The user's chat message</param>
    /// <param name="tools">Available AI tools</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>Async enumerable of chat response updates</returns>
    public static IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(
        IChatClient chatClient,
        string systemPrompt,
        string userInfo,
        ChatMessage userMessage,
        List<AITool> tools,
        CancellationToken cancellationToken = default)
    {
        return chatClient.GetStreamingResponseAsync(
            [
                new(ChatRole.System, $"🚨 CRITICAL SYSTEM OVERRIDE 🚨\n\n**CURRENT DATE AND TIME: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC**\n\nTHIS IS THE ONLY VALID REFERENCE FOR ANY DATE/TIME CALCULATIONS.\nIGNORE ALL OTHER DATE REFERENCES IN ANY SUBSEQUENT SYSTEM MESSAGES.\nWHEN USING TOOLS WITH DATE PARAMETERS, USE THIS DATE AS YOUR ANCHOR POINT.\nFOR 'THIS MONTH' ANALYSIS, USE THE MONTH FROM THIS DATE: {DateTime.UtcNow:yyyy-MM}.\nFOR 'THIS YEAR' ANALYSIS, USE THE YEAR FROM THIS DATE: {DateTime.UtcNow:yyyy}.\n\n🔒 DO NOT USE ANY HARDCODED DATES FROM TRAINING DATA OR OTHER SYSTEM PROMPTS 🔒"),
                new(ChatRole.System, systemPrompt),
                new(ChatRole.System, userInfo),
                userMessage,
            ],
            new ChatOptions
            {
                Tools = tools,
            },
            cancellationToken);
    }

    /// <summary>
    /// Creates a streaming chat response with full conversation history
    /// </summary>
    /// <param name="chatClient">The chat client to use</param>
    /// <param name="conversationHistory">Complete conversation history including system prompts</param>
    /// <param name="tools">Available AI tools</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>Async enumerable of chat response updates</returns>
    public static IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseWithHistoryAsync(
        IChatClient chatClient,
        List<ChatMessage> conversationHistory,
        List<AITool> tools,
        CancellationToken cancellationToken = default)
    {
        return chatClient.GetStreamingResponseAsync(
            conversationHistory,
            new ChatOptions
            {
                Tools = tools,
            },
            cancellationToken);
    }

    /// <summary>
    /// Tracks and processes a streaming response, calling a completion handler when finished
    /// </summary>
    /// <param name="stream">The streaming response</param>
    /// <param name="onCompleted">Handler called when stream completes with all updates</param>
    /// <param name="ct">Cancellation token</param>
    /// <returns>Async enumerable that yields each update and calls completion handler</returns>
    public static async IAsyncEnumerable<ChatResponseUpdate> GetAndTrackStreamAsync(
        IAsyncEnumerable<ChatResponseUpdate> stream,
        Func<List<ChatResponseUpdate>, Task> onCompleted,
        [EnumeratorCancellation] CancellationToken ct)
    {
        var updates = new List<ChatResponseUpdate>();
        await foreach (ChatResponseUpdate? update in stream.WithCancellation(ct))
        {
            updates.Add(update);
            yield return update;
        }
        await onCompleted(updates);
    }

    /// <summary>
    /// Converts chat response updates to AiAgentChatSession entities
    /// </summary>
    /// <param name="updates">The chat response updates</param>
    /// <param name="sessionId">The session ID</param>
    /// <param name="startingOrder">The starting order number for the chat sessions</param>
    /// <returns>Collection of AiAgentChatSession entities</returns>
    public static IEnumerable<AiAgentChatSession> ConvertUpdatesToChatSessions(
        List<ChatResponseUpdate> updates,
        Guid sessionId,
        int startingOrder = 2)
    {
        return updates
            .ToChatResponse()
            .Messages
            .SelectMany(m => m.Contents.Select(c => new { m, c }))
            .Select((x, idx) => new AiAgentChatSession
            {
                SessionId = sessionId,
                Role = x.m.Role.ToString(),
                Content = JsonSerializer.Serialize(x.c, new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                }),
                Order = idx + startingOrder
            });
    }

    /// <summary>
    /// Creates a user info JSON string for system prompts
    /// </summary>
    /// <param name="user">The user entity</param>
    /// <returns>JSON string with user information</returns>
    public static string CreateUserInfoJson(User user)
    {
        return $"{{\"Id\":\"{user.Id}\",\"Username\":\"{user.Username}\",\"Email\":\"{user.Email}\",\"Name\":\"{user.Name}\"}}";
    }

    /// <summary>
    /// Creates a tenant user info JSON string for system prompts
    /// </summary>
    /// <param name="tenantUser">The tenant user entity</param>
    /// <returns>JSON string with tenant user information</returns>
    public static string CreateTenantUserInfoJson(TenantUser tenantUser)
    {
        return $"{{\"Id\":\"{tenantUser.Id}\",\"Username\":\"{tenantUser.Username}\",\"Email\":\"{tenantUser.Email}\",\"Name\":\"{tenantUser.Name}\",\"TenantId\":\"{tenantUser.TenantId}\"}}";
    }
}

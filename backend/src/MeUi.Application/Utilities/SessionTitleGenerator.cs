using System.Text.RegularExpressions;
using Microsoft.Extensions.AI;

namespace MeUi.Application.Utilities;

public static class SessionTitleGenerator
{
    /// <summary>
    /// Generates a concise, descriptive title for an AI agent session based on the conversation
    /// </summary>
    /// <param name="userMessage">The initial user message</param>
    /// <param name="chatResponse">The complete chat response from the AI</param>
    /// <param name="chatClient">The chat client to use for title generation</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A concise session title (max 200 characters)</returns>
    public static async Task<string> GenerateSessionTitleAsync(
        string userMessage,
        IChatClient chatClient,
        CancellationToken cancellationToken = default)
    {
        try
        {
            ChatResponse response = await chatClient.GetResponseAsync(
                [
                    new ChatMessage(ChatRole.User, userMessage),
                    // new ChatMessage(ChatRole.Assistant, assistantResponse),
                    new ChatMessage(ChatRole.User, "Generate a concise, descriptive title (max 60 characters) for this conversation, dont just copy paste the chat, you need to take conclusion from the chat and what the assistant will answer. Use Title Case formatting (capitalize the first letter of each major word). Return ONLY the title text without quotes, explanations, or reasoning."),
                ],
                new ChatOptions { Temperature = 0.3f },
                cancellationToken);

            string title = response.Text?.Trim() ?? "Cybersecurity Analysis";

            title = RemoveThinkTags(title);

            if (title.Length > 200)
            {
                title = title[..197] + "...";
            }

            title = title.Trim('"', '\'', '"', '"');

            return string.IsNullOrWhiteSpace(title) ? "Cybersecurity Analysis" : title;
        }
        catch
        {
            string fallbackTitle = userMessage.Length > 200 ? userMessage[..197] + "..." : userMessage;
            return string.IsNullOrWhiteSpace(fallbackTitle) ? "Cybersecurity Analysis" : fallbackTitle;
        }
    }

    private static string RemoveThinkTags(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return text;
        }

        string result = Regex.Replace(text, @"<think>.*?</think>", "", RegexOptions.IgnoreCase | RegexOptions.Singleline);
        result = Regex.Replace(result, @"</?think>", "", RegexOptions.IgnoreCase);
        result = Regex.Replace(result, @"\s+", " ").Trim();

        return result;
    }
}

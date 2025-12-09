using Microsoft.Extensions.AI;
using System.Text.Json;

namespace MeUi.Application.Utilities;

public static class TenantToolIntentRouter
{
    private const string INTENT_SYSTEM_PROMPT = """
        You are a cybersecurity tool router. Analyze the user's message and determine which threat analysis categories are most relevant.

        Available categories:
        - "intelligence": General threat intelligence, overview data, executive summaries
        - "actors": Threat actors, APT groups, attack attribution 
        - "geographic": Country-based threats, regional analysis, geolocation data
        - "incident": Incident response, severity analysis, active incidents
        - "malware": Malware families, IOCs, malware analysis
        - "network": Network security, ports, protocols, infrastructure
        - "temporal": Time-based analysis, attack patterns over time

        Respond with ONLY a JSON array of the most relevant categories (maximum 3).
        Example: ["malware", "network"] or ["intelligence", "actors"]

        If unsure, default to ["intelligence"].
        """;

    public static async Task<List<AITool>> GetRelevantToolsAsync(
        string userMessage,
        IChatClient chatClient,
        IServiceProvider serviceProvider,
        Guid userId,
        Guid tenantId,
        CancellationToken cancellationToken = default)
    {
        try
        {
            // Use LLM to determine relevant categories
            ChatResponse response = await chatClient.GetResponseAsync(
                [
                    new ChatMessage(ChatRole.System, INTENT_SYSTEM_PROMPT),
                    new ChatMessage(ChatRole.User, userMessage)
                ],
                new ChatOptions { MaxOutputTokens = 50 },
                cancellationToken);

            string categoriesJson = response.Text?.Trim() ?? "[]";
            string[] categories = JsonSerializer.Deserialize<string[]>(categoriesJson) ?? ["intelligence"];

            // Get tools based on identified categories
            var tools = new List<AITool>();

            foreach (string category in categories.Take(3)) // Limit to max 3 categories
            {
                switch (category.ToLowerInvariant())
                {
                    case "intelligence":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId));
                        break;
                    case "actors":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatActorsTools(serviceProvider, userId, tenantId));
                        break;
                    case "geographic":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatGeographicTools(serviceProvider, userId, tenantId));
                        break;
                    case "incident":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatIncidentTools(serviceProvider, userId, tenantId));
                        break;
                    case "malware":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatMalwareTools(serviceProvider, userId, tenantId));
                        break;
                    case "network":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatNetworkTools(serviceProvider, userId, tenantId));
                        break;
                    case "temporal":
                        tools.AddRange(TenantAiToolsHelper.GetTenantThreatTemporalTools(serviceProvider, userId, tenantId));
                        break;
                }
            }

            // Fallback to intelligence tools if nothing matched
            if (tools.Count == 0)
            {
                tools.AddRange(TenantAiToolsHelper.GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId));
            }

            return tools.Take(20).ToList();
        }
        catch (Exception)
        {
            // Fallback to intelligence tools if LLM call fails
            return TenantAiToolsHelper.GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId).ToList();
        }
    }

    /// <summary>
    /// Simplified version using keyword matching instead of LLM (faster, no extra LLM call)
    /// </summary>
    public static List<AITool> GetRelevantToolsByKeywords(
        string userMessage,
        IServiceProvider serviceProvider,
        Guid userId,
        Guid tenantId)
    {
        string message = userMessage.ToLowerInvariant();
        var tools = new List<AITool>();

        // Keyword-based category detection
        if (message.Contains("malware") || message.Contains("virus") || message.Contains("trojan") || message.Contains("ioc"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatMalwareTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("actor") || message.Contains("apt") || message.Contains("group") || message.Contains("attribution"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatActorsTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("geographic") || message.Contains("country") || message.Contains("region") || message.Contains("location"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatGeographicTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("incident") || message.Contains("severity") || message.Contains("response") || message.Contains("alert"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatIncidentTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("network") || message.Contains("port") || message.Contains("protocol") || message.Contains("infrastructure"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatNetworkTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("temporal") || message.Contains("time") || message.Contains("hour") || message.Contains("day") || message.Contains("pattern"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatTemporalTools(serviceProvider, userId, tenantId));
        }

        if (message.Contains("overview") || message.Contains("summary") || message.Contains("executive") || message.Contains("landscape"))
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId));
        }

        // Fallback to intelligence tools if no keywords matched
        if (tools.Count == 0)
        {
            tools.AddRange(TenantAiToolsHelper.GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId));
        }

        return tools;
    }
}

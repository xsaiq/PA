namespace MeUi.Domain.Entities;

public class AiAgentTool : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string ToolType { get; set; } = string.Empty; // 'database_query', 'threat_analysis', 'report_generation'
    public string FunctionName { get; set; } = string.Empty;
    public string? Parameters { get; set; } // JSON schema as string
    public bool IsActive { get; set; } = true;
}

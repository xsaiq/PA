namespace MeUi.Application.Models;

public class AiAgentSystemPromptDto : BaseDto
{
    public string Name { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool IsDefault { get; set; }
    public bool IsActive { get; set; }
}

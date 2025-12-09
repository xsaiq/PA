namespace MeUi.Domain.Entities;

public class AiAgentSystemPrompt : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool IsDefault { get; set; } = false;
    public bool IsActive { get; set; } = true;

    public virtual ICollection<AiAgentSession> Sessions { get; set; } = [];
}

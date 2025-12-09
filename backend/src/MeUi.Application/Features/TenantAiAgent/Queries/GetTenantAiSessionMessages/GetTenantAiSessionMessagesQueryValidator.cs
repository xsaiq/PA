using FluentValidation;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSessionMessages;

public class GetTenantAiSessionMessagesQueryValidator : AbstractValidator<GetTenantAiSessionMessagesQuery>
{
    public GetTenantAiSessionMessagesQueryValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required");

        RuleFor(x => x.SessionId)
            .NotEmpty()
            .WithMessage("Session ID is required");

        RuleFor(x => x.TenantId)
            .NotEmpty()
            .WithMessage("Tenant ID is required");
    }
}

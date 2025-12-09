using FluentValidation;

namespace MeUi.Application.Features.TenantAiAgent.Queries.GetTenantAiSession;

public class GetTenantAiSessionQueryValidator : AbstractValidator<GetTenantAiSessionQuery>
{
    public GetTenantAiSessionQueryValidator()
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

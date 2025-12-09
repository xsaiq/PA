using FluentValidation;

namespace MeUi.Application.Features.AiAgent.Queries.GetAiSessionsPaginated;

public class GetAiSessionsPaginatedQueryValidator : AbstractValidator<GetAiSessionsPaginatedQuery>
{
    public GetAiSessionsPaginatedQueryValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required");

        RuleFor(x => x.Page)
            .GreaterThan(0)
            .WithMessage("Page must be greater than 0");

        RuleFor(x => x.PageSize)
            .InclusiveBetween(1, 100)
            .WithMessage("Page size must be between 1 and 100");

        RuleFor(x => x.SortDirection)
            .Must(x => x == null || x.ToLower() == "asc" || x.ToLower() == "desc")
            .WithMessage("Sort direction must be 'asc' or 'desc'");
    }
}

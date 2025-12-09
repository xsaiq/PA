using MediatR;

namespace MeUi.Application.Features.Tenants.Commands.BulkReplaceAsnRegistriesToTenant;

public record BulkReplaceAsnRegistriesToTenantCommand : IRequest<Unit>, MeUi.Application.Models.ITenantRequest
{
    public Guid TenantId { get; set; }
    public List<Guid> AsnRegistryIds { get; set; } = new();
}

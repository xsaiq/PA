using MeUi.Api.Endpoints;
using MeUi.Application.Features.Tenants.Commands.BulkReplaceAsnRegistriesToTenant;
using MeUi.Application.Interfaces;

namespace MeUi.Api.Endpoints.TenantAsnRegistries;

public class BulkReplaceAsnRegistriesToTenantEndpoint : BaseTenantAuthorizedEndpointWithoutResponse<BulkReplaceAsnRegistriesToTenantCommand, BulkReplaceAsnRegistriesToTenantEndpoint>, ITenantPermissionProvider, IPermissionProvider
{
    public static string TenantPermission => "UPDATE:ASN_REGISTRY";
    public static string Permission => "UPDATE:TENANT_ASN";

    public override void ConfigureEndpoint()
    {
        Put("api/v1/tenants/{tenantId}/asn-registries/bulk");
        Description(x => x.WithTags("Tenant ASN Assignment")
            .WithSummary("Replace ASN registries for tenant")
            .WithDescription("Replaces the full set of ASN registries assigned to a specific tenant with a new set. Requires UPDATE:TENANT_ASN or UPDATE:ASN_REGISTRY permission."));
    }

    protected override async Task HandleAuthorizedAsync(BulkReplaceAsnRegistriesToTenantCommand req, Guid userId, CancellationToken ct)
    {
        await Mediator.Send(req, ct);
        await SendSuccessAsync("ASN Registries replaced for tenant successfully", ct);
    }
}

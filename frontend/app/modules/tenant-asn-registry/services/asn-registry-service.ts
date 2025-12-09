import { apiClient } from "~/modules/shared/utils/api-client";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import type { PaginationDto } from "~/modules/shared/types";
import type { PaginationParam } from "~/modules/shared/types";

export class TenantAsnRegistryService {
  // Tenant-facing API only supports reading ASN registry records.

  static async getAsnPagination(
    accessToken?: string,
    tenantId?: string,
    params?: PaginationParam
  ) {
    return apiClient.get<PaginationDto<AsnRegistryDto>>(
      `/tenant/${tenantId}/asn-registries`,
      params,
      accessToken ?? undefined
    );
  }
}

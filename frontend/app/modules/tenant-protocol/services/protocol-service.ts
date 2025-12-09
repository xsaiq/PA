import { apiClient } from "~/modules/shared/utils/api-client";
import type { ProtocolDto } from "../types/protocol-dto";
import type { PaginationDto } from "~/modules/shared/types";
import type { PaginationParam } from "~/modules/shared/types";

export class TenantProtocolService {
  // Tenant-facing API only supports reading protocols.

  static async getProtocolPagination(
    accessToken?: string,
    tenantId?: string,
    params?: PaginationParam
  ) {
    return apiClient.get<PaginationDto<ProtocolDto>>(
      `/tenant/${tenantId}/protocols`,
      params,
      accessToken ?? undefined
    );
  }
}

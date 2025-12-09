import { apiClient } from "~/modules/shared/utils/api-client";
import type { PermissionDto } from "../types";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";

export class TenantPermissionService {
  static async getPermissions(accessToken?: string, tenantId?: string) {
    const res = await apiClient.get<PermissionDto[]>(
      `/tenants/${tenantId}/authorization/permissions`,
      {},
      accessToken
    );
    return res.data;
  }
}

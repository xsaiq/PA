import { apiClient } from "~/modules/shared/utils/api-client";
import type { PageGroupDto } from "../types";

export class TenantPageService {
  static async GetAccessiblePageGroups(
    tenantId: string,
    accessToken?: string
  ): Promise<PageGroupDto[]> {
    const path = `/tenants/${tenantId}/users/me/accessible-page-groups`;
    return (
      await apiClient.get<PageGroupDto[]>(
        path,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }
}

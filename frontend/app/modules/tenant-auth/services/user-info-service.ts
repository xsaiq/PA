import { apiClient } from "~/modules/shared/utils/api-client";
import type { UserInfoDto } from "../types";

export class TenantUserInfoService {
  static async fetchUserInfo(
    tenantId: string,
    accessToken?: string
  ): Promise<UserInfoDto> {
    return (
      await apiClient.get<UserInfoDto>(
        `/tenants/${tenantId}/users/me`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }
}

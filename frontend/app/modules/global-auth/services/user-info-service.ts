import { apiClient } from "~/modules/shared/utils/api-client";
import type { UserInfoDto } from "../types";

export class UserInfoService {
  static async fetchUserInfo(accessToken?: string): Promise<UserInfoDto> {
    return (
      await apiClient.get<UserInfoDto>(
        "/users/me",
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }
}

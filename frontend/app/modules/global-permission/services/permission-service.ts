import { apiClient } from "~/modules/shared/utils/api-client";
import type { PermissionDto } from "../types";

export class PermissionService {
  static async getPermissions(accessToken?: string) {
    const res = await apiClient.get<PermissionDto[]>(
      "/authorization/permissions",
      {},
      accessToken
    );
    return res.data;
  }
}

import { apiClient } from "~/modules/shared/utils/api-client";
import type { LoginRequests, LoginResponseData } from "../types";

export class TenantAuthService {
  static async login(payload: LoginRequests): Promise<LoginResponseData> {
    // tenant-specific login endpoint
    return (
      await apiClient.post<LoginResponseData>("/auth/tenant/login", payload)
    ).data;
  }

  static async refreshToken(): Promise<LoginResponseData> {
    return (await apiClient.post<LoginResponseData>("/auth/tenant/refresh", {}))
      .data;
  }

  static async logout(): Promise<void> {
    await apiClient.post("/auth/logout", {});
  }
}

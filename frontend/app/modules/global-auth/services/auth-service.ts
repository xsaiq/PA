import { apiClient } from "~/modules/shared/utils/api-client";
import type { ApiResponse } from "~/modules/shared/types";
import type { LoginRequests, LoginResponseData } from "../types";

export class AuthService {
  static async login(payload: LoginRequests): Promise<LoginResponseData> {
    return (await apiClient.post<LoginResponseData>("/auth/login", payload))
      .data;
  }

  static async refreshToken(): Promise<LoginResponseData> {
    return (await apiClient.post<LoginResponseData>("/auth/refresh", {})).data;
  }

  static async logout(): Promise<ApiResponse<any>> {
    return apiClient.post("/auth/logout", {});
  }
}

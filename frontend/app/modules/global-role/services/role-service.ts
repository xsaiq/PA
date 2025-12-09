import type { PaginationDto, PaginationParam } from "~/modules/shared/types";
import type { RoleDto, CreateRolePayload, UpdateRolePayload } from "../types";
import { apiClient } from "~/modules/shared/utils/api-client";

export class RoleService {
  static async getRolesPagination(
    params: PaginationParam,
    accessToken?: string
  ): Promise<PaginationDto<RoleDto>> {
    return (
      await apiClient.get<PaginationDto<RoleDto>>(
        "/roles",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRoleDetail(id: string, accessToken?: string) {
    return apiClient.get<RoleDto>(
      `/roles/${id}`,
      undefined,
      accessToken ?? undefined
    );
  }

  static async createRole(payload: CreateRolePayload, accessToken?: string) {
    return apiClient.post<string>("/roles", payload, accessToken ?? undefined);
  }

  static async updateRole(
    id: string,
    payload: UpdateRolePayload,
    accessToken?: string
  ) {
    return apiClient.put<string>(
      `/roles/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteRole(id: string, accessToken?: string) {
    return apiClient.delete<string>(`/roles/${id}`, accessToken ?? undefined);
  }
}

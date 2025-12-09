import type { PaginationDto, PaginationParam } from "~/modules/shared/types";
import type { RoleDto, CreateRolePayload, UpdateRolePayload } from "../types";
import { apiClient } from "~/modules/shared/utils/api-client";

export class TenantRoleService {
  static async getRolesPagination(
    tenantId: string,
    params: PaginationParam,
    accessToken?: string
  ): Promise<PaginationDto<RoleDto>> {
    return (
      await apiClient.get<PaginationDto<RoleDto>>(
        `/tenants/${tenantId}/roles`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRoleDetail(
    tenantId: string,
    id: string,
    accessToken?: string
  ) {
    return apiClient.get<RoleDto>(
      `/tenants/${tenantId}/roles/${id}`,
      undefined,
      accessToken ?? undefined
    );
  }

  static async createRole(
    tenantId: string,
    payload: CreateRolePayload,
    accessToken?: string
  ) {
    return apiClient.post<string>(
      `/tenants/${tenantId}/roles`,
      payload,
      accessToken ?? undefined
    );
  }

  static async updateRole(
    tenantId: string,
    id: string,
    payload: UpdateRolePayload,
    accessToken?: string
  ) {
    return apiClient.put<string>(
      `/tenants/${tenantId}/roles/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteRole(tenantId: string, id: string, accessToken?: string) {
    return apiClient.delete<string>(
      `/tenants/${tenantId}/roles/${id}`,
      accessToken ?? undefined
    );
  }
}

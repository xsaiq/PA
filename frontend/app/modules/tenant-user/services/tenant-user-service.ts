import type { PaginationDto } from "~/modules/shared/types";
import type {
  TenantUserDto,
  CreateTenantUserPayload,
  UpdateTenantUserPayload,
  tenantUserPaginationParam,
} from "../types";
import { apiClient } from "~/modules/shared/utils/api-client";

export class TenantUserService {
  static async getUserPagination(
    tenantId: string,
    params: tenantUserPaginationParam,
    accessToken?: string
  ): Promise<PaginationDto<TenantUserDto>> {
    return (
      await apiClient.get<PaginationDto<TenantUserDto>>(
        `/tenants/${tenantId}/users`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getUserDetail(
    tenantId: string,
    id: string,
    accessToken?: string
  ): Promise<TenantUserDto> {
    return (
      await apiClient.get<TenantUserDto>(
        `/tenants/${tenantId}/users/${id}`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async createUser(
    tenantId: string,
    payload: CreateTenantUserPayload,
    accessToken?: string
  ) {
    await apiClient.post<null>(
      `/tenants/${tenantId}/users`,
      payload,
      accessToken ?? undefined
    );
  }

  static async updateUser(
    tenantId: string,
    id: string,
    payload: UpdateTenantUserPayload,
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/tenants/${tenantId}/users/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteUser(tenantId: string, id: string, accessToken?: string) {
    return apiClient.delete<string>(
      `/tenants/${tenantId}/users/${id}`,
      accessToken ?? undefined
    );
  }
}

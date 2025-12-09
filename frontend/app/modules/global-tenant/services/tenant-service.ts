import type {
  ApiResponse,
  PaginationDto,
  PaginationParam,
} from "~/modules/shared/types";
import type {
  TenantDto,
  CreateTenantCommand,
  UpdateTenantCommand,
} from "../types";
import { apiClient } from "~/modules/shared/utils/api-client";

export class TenantService {
  private static readonly BASE_URL = "/tenants";

  static async getTenants(
    params: PaginationParam & { isActive?: boolean },
    accessToken?: string
  ): Promise<ApiResponse<PaginationDto<TenantDto>>> {
    return apiClient.get(this.BASE_URL, params, accessToken);
  }

  static async getTenantById(
    id: string,
    accessToken?: string
  ): Promise<ApiResponse<TenantDto>> {
    return apiClient.get(`${this.BASE_URL}/${id}`, undefined, accessToken);
  }

  static async createTenant(
    data: CreateTenantCommand,
    accessToken?: string
  ): Promise<ApiResponse<string>> {
    return apiClient.post(this.BASE_URL, data, accessToken);
  }

  static async updateTenant(
    id: string,
    data: UpdateTenantCommand,
    accessToken?: string
  ): Promise<ApiResponse<string>> {
    return apiClient.put(`${this.BASE_URL}/${id}`, data, accessToken);
  }

  static async deleteTenant(
    id: string,
    accessToken?: string
  ): Promise<ApiResponse<void>> {
    return apiClient.delete(`${this.BASE_URL}/${id}`, accessToken);
  }

  static async assignAsnRegistriesBulk(
    tenantId: string,
    asnRegistryIds: string[],
    accessToken?: string
  ): Promise<ApiResponse<string>> {
    return apiClient.post(
      `${this.BASE_URL}/${tenantId}/asn-registries/bulk`,
      { asnRegistryIds },
      accessToken
    );
  }
}

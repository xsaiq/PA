import { apiClient } from "~/modules/shared/utils/api-client";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import type { PaginationDto } from "~/modules/shared/types";
import type { PaginationParam } from "~/modules/shared/types";

export class AsnRegistryService {
  static async createAsn(
    payload: { asn: number; name: string },
    accessToken?: string
  ) {
    await apiClient.post<null>(
      `/asn-registries`,
      payload,
      accessToken ?? undefined
    );
  }

  static async updateAsn(
    id: string,
    payload: { asn: number; name: string },
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/asn-registries/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteAsn(id: string, accessToken?: string) {
    return apiClient.delete<string>(
      `/asn-registries/${id}`,
      accessToken ?? undefined
    );
  }

  static async getAsnPagination(
    accessToken?: string,
    params?: PaginationParam
  ) {
    return (
      await apiClient.get<PaginationDto<AsnRegistryDto>>(
        "/asn-registries",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

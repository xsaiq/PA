import { apiClient } from "~/modules/shared/utils/api-client";
import type { ProtocolDto } from "../types/protocol-dto";
import type { PaginationDto } from "~/modules/shared/types";
import type { PaginationParam } from "~/modules/shared/types";

export class ProtocolService {
  static async createProtocol(payload: { name: string }, accessToken?: string) {
    await apiClient.post<null>("/protocols", payload, accessToken ?? undefined);
  }

  static async updateProtocol(
    id: string,
    payload: { name: string },
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/protocols/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteProtocol(id: string, accessToken?: string) {
    return apiClient.delete<string>(
      `/protocols/${id}`,
      accessToken ?? undefined
    );
  }

  static async getProtocolPagination(
    accessToken?: string,
    params?: PaginationParam
  ) {
    return apiClient.get<PaginationDto<ProtocolDto>>(
      "/protocols",
      params,
      accessToken ?? undefined
    );
  }
}

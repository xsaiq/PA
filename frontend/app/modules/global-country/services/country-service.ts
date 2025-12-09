import type { PaginationDto, PaginationParam } from "~/modules/shared/types";
import type { CountryDto } from "../types/country-dto";
import { apiClient } from "~/modules/shared/utils/api-client";

export class CountryService {
  static async getCountriesPagination(
    params: PaginationParam,
    accessToken?: string
  ): Promise<PaginationDto<CountryDto>> {
    const res = await apiClient.get<PaginationDto<CountryDto>>(
      "/countries",
      params,
      accessToken
    );
    return res.data;
  }

  static async createCountry(payload: CountryDto, accessToken?: string) {
    await apiClient.post<null>("/countries", payload, accessToken ?? undefined);
  }

  static async updateCountry(
    id: string,
    payload: CountryDto,
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/countries/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async deleteCountry(id: string, accessToken?: string) {
    return apiClient.delete<string>(
      `/countries/${id}`,
      accessToken ?? undefined
    );
  }
}

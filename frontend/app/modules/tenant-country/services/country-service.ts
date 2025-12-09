import { apiClient } from "~/modules/shared/utils/api-client";
import type { CountryDto } from "../types/country-dto";
import type { PaginationDto } from "~/modules/shared/types";
import type { PaginationParam } from "~/modules/shared/types";

export class TenantCountryService {
  static async getCountriesPagination(
    accessToken?: string,
    tenantId?: string,
    params?: PaginationParam
  ) {
    return apiClient.get<PaginationDto<CountryDto>>(
      `/tenant/${tenantId}/countries`,
      params,
      accessToken ?? undefined
    );
  }
}

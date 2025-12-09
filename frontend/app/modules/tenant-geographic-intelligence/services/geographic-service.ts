import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  CategoryCountryTrendPointDto,
  CountryAsnCorrelationDto,
  CountryAttackTrendPointDto,
  CountryAttackRankingDto,
  CrossBorderFlowDto,
  RegionalTimeBucketDto,
} from "../types";

export class TenantGeographicService {
  static async getTopCountriesCategoryTrend(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CategoryCountryTrendPointDto[]>(
        `/tenant/${tenantId}/threat-geographic/country-category-timeline`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryAsnCorrelation(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAsnCorrelationDto[]>(
        `/tenant/${tenantId}/threat-geographic/country-asn-correlation`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryAttackTrends(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAttackTrendPointDto[]>(
        `/tenant/${tenantId}/threat-geographic/trends`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryRankings(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAttackRankingDto[]>(
        `/tenant/${tenantId}/threat-geographic/country-rankings`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCrossBorderFlows(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CrossBorderFlowDto[]>(
        `/tenant/${tenantId}/threat-geographic/cross-border-flows`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRegionalTimeActivity(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RegionalTimeBucketDto[]>(
        `/tenant/${tenantId}/threat-geographic/regional-timezone-activity`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

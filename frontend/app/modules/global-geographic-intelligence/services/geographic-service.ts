import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  CategoryCountryTrendPointDto,
  CountryAsnCorrelationDto,
  CountryAttackTrendPointDto,
  CountryAttackRankingDto,
  CrossBorderFlowDto,
  RegionalTimeBucketDto,
} from "../types";

export class GeographicService {
  static async getTopCountriesCategoryTrend(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CategoryCountryTrendPointDto[]>(
        "/threat-geographic/top-countries-category-trend",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryAsnCorrelation(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAsnCorrelationDto[]>(
        "/threat-geographic/country-asn-correlation",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryAttackTrends(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAttackTrendPointDto[]>(
        "/threat-geographic/country-attack-trends",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCountryRankings(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CountryAttackRankingDto[]>(
        "/threat-geographic/country-rankings",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCrossBorderFlows(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CrossBorderFlowDto[]>(
        "/threat-geographic/cross-border-flows",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRegionalTimeActivity(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RegionalTimeBucketDto[]>(
        "/threat-geographic/regional-time-activity",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  ActivityTimelineDto,
  ExecutiveSummaryDto,
  HighRiskSourceIpDto,
  ThreatCategoryAnalysisDto,
  ProtocolDistributionDto,
  TopSourceCountryDto,
  TopTargetedPortDto,
  TopThreatCategoryDto,
  OverviewTimeRangeParams,
  ActivityTimelineParams,
} from "~/modules/tenant-overview/types";

export class TenantOverviewService {
  static async getActivityTimeline(
    tenantId: string,
    accessToken?: string,
    params?: ActivityTimelineParams
  ) {
    return (
      await apiClient.get<ActivityTimelineDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/activity-timeline`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getExecutiveSummary(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ExecutiveSummaryDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/executive-summary`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getHighRiskSourceIps(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<HighRiskSourceIpDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/high-risk-source-ips`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolDistribution(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ProtocolDistributionDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/protocol-distribution`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getThreatCategoryAnalysis(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ThreatCategoryAnalysisDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/threat-category-analysis`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopSourceCountries(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopSourceCountryDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/top-source-countries`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopTargetedPorts(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopTargetedPortDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/top-targeted-ports`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopThreatCategories(
    tenantId: string,
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopThreatCategoryDto>(
        `/tenant/${tenantId}/threat-intelligent-overview/top-threat-categories`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

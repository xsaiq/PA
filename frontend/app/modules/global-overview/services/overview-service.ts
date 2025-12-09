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
} from "../types/index";

export class OverviewService {
  static async getActivityTimeline(
    accessToken?: string,
    params?: ActivityTimelineParams
  ) {
    return (
      await apiClient.get<ActivityTimelineDto>(
        "/threat-intelligent-overview/activity-timeline",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getExecutiveSummary(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ExecutiveSummaryDto>(
        "/threat-intelligent-overview/executive-summary",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getHighRiskSourceIps(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<HighRiskSourceIpDto>(
        "/threat-intelligent-overview/high-risk-source-ips",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolDistribution(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ProtocolDistributionDto>(
        "/threat-intelligent-overview/protocol-distribution",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getThreatCategoryAnalysis(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<ThreatCategoryAnalysisDto>(
        "/threat-intelligent-overview/threat-category-analysis",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopSourceCountries(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopSourceCountryDto>(
        "/threat-intelligent-overview/top-source-countries",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopTargetedPorts(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopTargetedPortDto>(
        "/threat-intelligent-overview/top-targeted-ports",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTopThreatCategories(
    accessToken?: string,
    params?: OverviewTimeRangeParams
  ) {
    return (
      await apiClient.get<TopThreatCategoryDto>(
        "/threat-intelligent-overview/top-threat-categories",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

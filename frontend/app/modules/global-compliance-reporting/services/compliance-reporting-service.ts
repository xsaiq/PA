import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  AttackCategoryDto,
  ComplianceScoreDto,
  RiskLevelDto,
  ExecutiveSummaryDto,
  KpiTrendPointDto,
  RegionalRiskDto,
} from "../types";

export class ComplianceReportingService {
  static async getAttackCategories(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<AttackCategoryDto[]>(
        "/threat-compliance/attack-categories",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getComplianceScore(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ComplianceScoreDto>(
        "/threat-compliance/compliance-score",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCurrentRisk(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RiskLevelDto>(
        "/threat-compliance/current-risk",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getExecutiveSummary(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ExecutiveSummaryDto[]>(
        "/threat-compliance/executive-summary",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getKpiTrend(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<KpiTrendPointDto[]>(
        "/threat-compliance/kpi-trend",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRegionalRisk(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RegionalRiskDto[]>(
        "/threat-compliance/regional-risk",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

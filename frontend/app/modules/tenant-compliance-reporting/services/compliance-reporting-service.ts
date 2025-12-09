import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  AttackCategoryDto,
  ComplianceScoreDto,
  RiskLevelDto,
  ExecutiveSummaryDto,
  KpiTrendPointDto,
  RegionalRiskDto,
} from "../types";

export class TenantComplianceReportingService {
  static async getAttackCategories(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<AttackCategoryDto[]>(
        `/tenant/${tenantId}/threat-compliance/attack-category-analysis`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getComplianceScore(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ComplianceScoreDto>(
        `/tenant/${tenantId}/threat-compliance/compliance-score`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCurrentRisk(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RiskLevelDto>(
        `/tenant/${tenantId}/threat-compliance/current-risk`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getExecutiveSummary(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ExecutiveSummaryDto[]>(
        `/tenant/${tenantId}/threat-compliance/executive-summary`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getKpiTrend(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<KpiTrendPointDto[]>(
        `/tenant/${tenantId}/threat-compliance/kpi-trend`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getRegionalRisk(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<RegionalRiskDto[]>(
        `/tenant/${tenantId}/threat-compliance/regional-risk`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

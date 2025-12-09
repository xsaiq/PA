import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { ComplianceReportingService } from "../services/compliance-reporting-service";
import type {
  AttackCategoryDto,
  ComplianceScoreDto,
  RiskLevelDto,
  ExecutiveSummaryDto,
  KpiTrendPointDto,
  RegionalRiskDto,
} from "../types";

export const complianceReportingKeys = {
  all: ["global-compliance-reporting"] as const,
  attackCategories: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "attack-categories", params] as const,
  complianceScore: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "compliance-score", params] as const,
  currentRisk: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "current-risk", params] as const,
  executiveSummary: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "executive-summary", params] as const,
  kpiTrend: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "kpi-trend", params] as const,
  regionalRisk: (params: Record<string, unknown>) =>
    [...complianceReportingKeys.all, "regional-risk", params] as const,
};

export function useAttackCategories(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.attackCategories(params),
    queryFn: () =>
      ComplianceReportingService.getAttackCategories(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useComplianceScore(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.complianceScore(params),
    queryFn: () =>
      ComplianceReportingService.getComplianceScore(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCurrentRisk(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.currentRisk(params),
    queryFn: () =>
      ComplianceReportingService.getCurrentRisk(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useExecutiveSummary(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.executiveSummary(params),
    queryFn: () =>
      ComplianceReportingService.getExecutiveSummary(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useKpiTrend(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.kpiTrend(params),
    queryFn: () =>
      ComplianceReportingService.getKpiTrend(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useRegionalRisk(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: complianceReportingKeys.regionalRisk(params),
    queryFn: () =>
      ComplianceReportingService.getRegionalRisk(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

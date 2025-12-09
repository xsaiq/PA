import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantComplianceReportingService } from "../services/compliance-reporting-service";
import type {
  AttackCategoryDto,
  ComplianceScoreDto,
  RiskLevelDto,
  ExecutiveSummaryDto,
  KpiTrendPointDto,
  RegionalRiskDto,
} from "../types";

export const tenantComplianceReportingKeys = {
  all: ["tenant-compliance-reporting"] as const,
  attackCategories: (params: Record<string, unknown>) =>
    [
      ...tenantComplianceReportingKeys.all,
      "attack-categories",
      params,
    ] as const,
  complianceScore: (params: Record<string, unknown>) =>
    [...tenantComplianceReportingKeys.all, "compliance-score", params] as const,
  currentRisk: (params: Record<string, unknown>) =>
    [...tenantComplianceReportingKeys.all, "current-risk", params] as const,
  executiveSummary: (params: Record<string, unknown>) =>
    [
      ...tenantComplianceReportingKeys.all,
      "executive-summary",
      params,
    ] as const,
  kpiTrend: (params: Record<string, unknown>) =>
    [...tenantComplianceReportingKeys.all, "kpi-trend", params] as const,
  regionalRisk: (params: Record<string, unknown>) =>
    [...tenantComplianceReportingKeys.all, "regional-risk", params] as const,
};

export function useAttackCategories(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<AttackCategoryDto[]>({
    queryKey: tenantComplianceReportingKeys
      .attackCategories(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getAttackCategories(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useComplianceScore(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ComplianceScoreDto>({
    queryKey: tenantComplianceReportingKeys
      .complianceScore(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getComplianceScore(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCurrentRisk(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<RiskLevelDto>({
    queryKey: tenantComplianceReportingKeys
      .currentRisk(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getCurrentRisk(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useExecutiveSummary(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ExecutiveSummaryDto[]>({
    queryKey: tenantComplianceReportingKeys
      .executiveSummary(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getExecutiveSummary(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useKpiTrend(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<KpiTrendPointDto[]>({
    queryKey: tenantComplianceReportingKeys
      .kpiTrend(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getKpiTrend(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useRegionalRisk(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<RegionalRiskDto[]>({
    queryKey: tenantComplianceReportingKeys
      .regionalRisk(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantComplianceReportingService.getRegionalRisk(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

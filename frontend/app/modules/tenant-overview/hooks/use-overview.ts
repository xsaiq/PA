import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { TenantOverviewService } from "../services/overview-service";
import type { ActivityTimelineDto } from "~/modules/tenant-overview/types/activity-timeline-dto";
import type { ExecutiveSummaryDto } from "~/modules/tenant-overview/types/executive-summary-dto";
import type { HighRiskSourceIpDto } from "~/modules/tenant-overview/types/high-risk-source-ip-dto";
import type { ProtocolDistributionDto } from "~/modules/tenant-overview/types/protocol-distribution-dto";
import type { ThreatCategoryAnalysisDto } from "~/modules/tenant-overview/types/threat-category-analysis-dto";
import type { TopSourceCountryDto } from "~/modules/tenant-overview/types/top-source-country-dto";
import type {
  OverviewTimeRangeParams,
  ActivityTimelineParams,
} from "~/modules/tenant-overview/types/overview-params";
import type { TopTargetedPortDto } from "~/modules/tenant-overview/types/top-targeted-port-dto";
import type { TopThreatCategoryDto } from "~/modules/tenant-overview/types/top-threat-category-dto";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";

export const overviewKeys = {
  all: () => ["tenant-overview"] as const,
  timeline: (tenantId: string | undefined, params?: ActivityTimelineParams) =>
    [...overviewKeys.all(), "timeline", tenantId, params] as const,
  threatCategoryAnalysis: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) =>
    [
      ...overviewKeys.all(),
      "threat-category-analysis",
      tenantId,
      params,
    ] as const,
  topSourceCountries: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) =>
    [...overviewKeys.all(), "top-source-countries", tenantId, params] as const,
  topThreatCategories: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) =>
    [...overviewKeys.all(), "top-threat-categories", tenantId, params] as const,
  executiveSummary: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) => [...overviewKeys.all(), "executive-summary", tenantId, params] as const,
  highRiskSourceIps: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) =>
    [...overviewKeys.all(), "high-risk-source-ips", tenantId, params] as const,
  protocolDistribution: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) =>
    [...overviewKeys.all(), "protocol-distribution", tenantId, params] as const,
  topTargetedPorts: (
    tenantId: string | undefined,
    params?: OverviewTimeRangeParams
  ) => [...overviewKeys.all(), "top-targeted-ports", tenantId, params] as const,
};

export function useActivityTimeline(params?: ActivityTimelineParams) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<ActivityTimelineDto>({
    queryKey: overviewKeys.timeline(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getActivityTimeline(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !!tenantId && !!accessToken,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useExecutiveSummary(params: OverviewTimeRangeParams) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: overviewKeys.executiveSummary(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getExecutiveSummary(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !!tenantId && !!accessToken,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useHighRiskSourceIps(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<HighRiskSourceIpDto>({
    queryKey: overviewKeys.highRiskSourceIps(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getHighRiskSourceIps(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useProtocolDistribution(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<ProtocolDistributionDto>({
    queryKey: overviewKeys.protocolDistribution(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getProtocolDistribution(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useThreatCategoryAnalysis(params?: OverviewTimeRangeParams) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<ThreatCategoryAnalysisDto>({
    queryKey: overviewKeys.threatCategoryAnalysis(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getThreatCategoryAnalysis(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !!tenantId && !!accessToken,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useTopSourceCountries(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<TopSourceCountryDto>({
    queryKey: overviewKeys.topSourceCountries(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getTopSourceCountries(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useTopTargetedPorts(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<TopTargetedPortDto>({
    queryKey: overviewKeys.topTargetedPorts(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getTopTargetedPorts(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
export function useTopThreatCategories(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<TopThreatCategoryDto>({
    queryKey: overviewKeys.topThreatCategories(tenantId, params),
    queryFn: () =>
      TenantOverviewService.getTopThreatCategories(
        tenantId as string,
        accessToken,
        params
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

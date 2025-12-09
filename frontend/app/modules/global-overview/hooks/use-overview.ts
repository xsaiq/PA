import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { OverviewService } from "../services/overview-service";
import type { ActivityTimelineDto } from "../types/activity-timeline-dto";
import type { ExecutiveSummaryDto } from "../types/executive-summary-dto";
import type { HighRiskSourceIpDto } from "../types/high-risk-source-ip-dto";
import type { ProtocolDistributionDto } from "../types/protocol-distribution-dto";
import type { ThreatCategoryAnalysisDto } from "../types/threat-category-analysis-dto";
import type { TopSourceCountryDto } from "../types/top-source-country-dto";
import type {
  OverviewTimeRangeParams,
  ActivityTimelineParams,
} from "../types/overview-params";
import type { TopTargetedPortDto } from "../types/top-targeted-port-dto";
import type { TopThreatCategoryDto } from "../types/top-threat-category-dto";

export const overviewKeys = {
  all: () => ["overview"] as const,
  timeline: (params?: ActivityTimelineParams) =>
    [...overviewKeys.all(), "timeline", params] as const,
  threatCategoryAnalysis: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "threat-category-analysis", params] as const,
  topSourceCountries: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "top-source-countries", params] as const,
  topThreatCategories: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "top-threat-categories", params] as const,
  executiveSummary: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "executive-summary", params] as const,
  highRiskSourceIps: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "high-risk-source-ips", params] as const,
  protocolDistribution: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "protocol-distribution", params] as const,
  topTargetedPorts: (params?: OverviewTimeRangeParams) =>
    [...overviewKeys.all(), "top-targeted-ports", params] as const,
};

export function useActivityTimeline(params?: ActivityTimelineParams) {
  const { accessToken } = useAuth();

  return useQuery<ActivityTimelineDto>({
    queryKey: overviewKeys.timeline(params),
    queryFn: () => OverviewService.getActivityTimeline(accessToken, params),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useExecutiveSummary(params: OverviewTimeRangeParams) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: overviewKeys.executiveSummary(params),
    queryFn: () => OverviewService.getExecutiveSummary(accessToken, params),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useHighRiskSourceIps(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useAuth();

  return useQuery<HighRiskSourceIpDto>({
    queryKey: overviewKeys.highRiskSourceIps(params),
    queryFn: () => OverviewService.getHighRiskSourceIps(accessToken, params),
    enabled: !isInitialLoading,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useProtocolDistribution(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useAuth();

  return useQuery<ProtocolDistributionDto>({
    queryKey: overviewKeys.protocolDistribution(params),
    queryFn: () => OverviewService.getProtocolDistribution(accessToken, params),
    enabled: !isInitialLoading,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useThreatCategoryAnalysis(params?: OverviewTimeRangeParams) {
  const { accessToken } = useAuth();

  return useQuery<ThreatCategoryAnalysisDto>({
    queryKey: overviewKeys.threatCategoryAnalysis(params),
    queryFn: () =>
      OverviewService.getThreatCategoryAnalysis(accessToken, params),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useTopSourceCountries(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useAuth();

  return useQuery<TopSourceCountryDto>({
    queryKey: overviewKeys.topSourceCountries(params),
    queryFn: () => OverviewService.getTopSourceCountries(accessToken, params),
    enabled: !isInitialLoading,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useTopTargetedPorts(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useAuth();

  return useQuery<TopTargetedPortDto>({
    queryKey: overviewKeys.topTargetedPorts(params),
    queryFn: () => OverviewService.getTopTargetedPorts(accessToken, params),
    enabled: !isInitialLoading,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
export function useTopThreatCategories(params?: OverviewTimeRangeParams) {
  const { accessToken, isInitialLoading } = useAuth();

  return useQuery<TopThreatCategoryDto>({
    queryKey: overviewKeys.topThreatCategories(params),
    queryFn: () => OverviewService.getTopThreatCategories(accessToken, params),
    enabled: !isInitialLoading,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

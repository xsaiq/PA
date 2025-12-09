import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { TenantTemporalAnalyticsService } from "../services/temporal-analytics-service";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import type {
  TimeSeriesDto,
  CampaignDurationDto,
  HourDayHeatmapDto,
  MonthlyGrowthDto,
  PeakActivityDto,
  TimePeriodSeriesDto,
  DayOfWeekDto,
  TemporalTimeRangeParams,
} from "../types";

export const tenantTemporalKeys = {
  all: () => ["tenant-temporal"] as const,
  hourPattern: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "24-hour-pattern", params] as const,
  campaignDuration: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "campaign-duration", params] as const,
  hourDayHeatmap: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "hour-day-heatmap", params] as const,
  monthlyGrowth: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "monthly-growth", params] as const,
  peakActivity: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "peak-activity", params] as const,
  timeOfDayPatterns: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "time-of-day-patterns", params] as const,
  weekdayWeekendTrends: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "weekday-weekend-trends", params] as const,
  timePeriodSeries: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "time-period-series", params] as const,
  dayOfWeek: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "day-of-week", params] as const,
  weeklyDistribution: (params?: TemporalTimeRangeParams) =>
    [...tenantTemporalKeys.all(), "weekly-distribution", params] as const,
};

export function use24HourPattern(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TimeSeriesDto>({
    queryKey: [...tenantTemporalKeys.hourPattern(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetch24HourPattern(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useCampaignDuration(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CampaignDurationDto>({
    queryKey: [...tenantTemporalKeys.campaignDuration(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchCampaignDuration(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useHourDayHeatmap(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<HourDayHeatmapDto>({
    queryKey: [...tenantTemporalKeys.hourDayHeatmap(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchHourDayHeatmap(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useMonthlyGrowth(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<MonthlyGrowthDto>({
    queryKey: [...tenantTemporalKeys.monthlyGrowth(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchMonthlyGrowth(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function usePeakActivity(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<PeakActivityDto>({
    queryKey: [...tenantTemporalKeys.peakActivity(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchPeakActivity(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useTimePeriodSeries(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TimePeriodSeriesDto>({
    queryKey: [...tenantTemporalKeys.timePeriodSeries(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchTimePeriodSeries(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useDayOfWeek(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<DayOfWeekDto>({
    queryKey: [...tenantTemporalKeys.dayOfWeek(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchDayOfWeek(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

// Aliases to match global hook names used by components
export function useTimeOfDayPatterns(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TimePeriodSeriesDto>({
    queryKey: [...tenantTemporalKeys.timeOfDayPatterns(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchTimeOfDayPatterns(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useWeekdayWeekendTrends(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TimeSeriesDto>({
    queryKey: [...tenantTemporalKeys.weekdayWeekendTrends(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchWeekdayWeekendTrends(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useWeeklyDistribution(params?: TemporalTimeRangeParams) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<DayOfWeekDto>({
    queryKey: [...tenantTemporalKeys.weeklyDistribution(params), tenantId],
    queryFn: async () =>
      TenantTemporalAnalyticsService.fetchWeeklyDistribution(
        tenantId as string,
        params,
        accessToken
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

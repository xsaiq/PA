import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { TemporalAnalyticsService } from "../services/temporal-analytics-service";
import type {
    TimeSeriesDto,
    CampaignDurationDto,
    HourDayHeatmapDto,
    MonthlyGrowthDto,
    PeakActivityDto,
    TimePeriodSeriesDto,
    DayOfWeekDto,
    TemporalTimeRangeParams,
} from "../types/index";

export const temporalAnalyticsKeys = {
    all: () => ["temporal-analytics"] as const,
    hourPattern: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "24-hour-pattern", params] as const,
    campaignDuration: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "campaign-duration", params] as const,
    hourDayHeatmap: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "hour-day-heatmap", params] as const,
    monthlyGrowth: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "monthly-growth", params] as const,
    peakActivity: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "peak-activity", params] as const,
    timeOfDayPatterns: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "time-of-day-patterns", params] as const,
    weekdayWeekendTrends: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "weekday-weekend-trends", params] as const,
    weeklyDistribution: (params?: TemporalTimeRangeParams) =>
        [...temporalAnalyticsKeys.all(), "weekly-distribution", params] as const,
};

export function use24HourPattern(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<TimeSeriesDto>({
        queryKey: temporalAnalyticsKeys.hourPattern(params),
        queryFn: () => TemporalAnalyticsService.get24HourPattern(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useCampaignDuration(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<CampaignDurationDto>({
        queryKey: temporalAnalyticsKeys.campaignDuration(params),
        queryFn: () => TemporalAnalyticsService.getCampaignDuration(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useHourDayHeatmap(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<HourDayHeatmapDto>({
        queryKey: temporalAnalyticsKeys.hourDayHeatmap(params),
        queryFn: () => TemporalAnalyticsService.getHourDayHeatmap(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useMonthlyGrowth(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<MonthlyGrowthDto>({
        queryKey: temporalAnalyticsKeys.monthlyGrowth(params),
        queryFn: () => TemporalAnalyticsService.getMonthlyGrowth(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function usePeakActivity(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<PeakActivityDto>({
        queryKey: temporalAnalyticsKeys.peakActivity(params),
        queryFn: () => TemporalAnalyticsService.getPeakActivity(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useTimeOfDayPatterns(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<TimePeriodSeriesDto>({
        queryKey: temporalAnalyticsKeys.timeOfDayPatterns(params),
        queryFn: () => TemporalAnalyticsService.getTimeOfDayPatterns(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useWeekdayWeekendTrends(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<TimeSeriesDto>({
        queryKey: temporalAnalyticsKeys.weekdayWeekendTrends(params),
        queryFn: () => TemporalAnalyticsService.getWeekdayWeekendTrends(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}

export function useWeeklyDistribution(params?: TemporalTimeRangeParams) {
    const { accessToken, isInitialLoading } = useAuth();

    return useQuery<DayOfWeekDto>({
        queryKey: temporalAnalyticsKeys.weeklyDistribution(params),
        queryFn: () => TemporalAnalyticsService.getWeeklyDistribution(accessToken, params),
        enabled: !isInitialLoading,
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
    });
}
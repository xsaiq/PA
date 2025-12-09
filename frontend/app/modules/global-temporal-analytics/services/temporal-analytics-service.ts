import { apiClient } from "~/modules/shared/utils/api-client";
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

export class TemporalAnalyticsService {
    static async get24HourPattern(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<TimeSeriesDto>(
                "/threat-temporal/24-hour-pattern",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getCampaignDuration(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<CampaignDurationDto>(
                "/threat-temporal/campaign-duration",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getHourDayHeatmap(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<HourDayHeatmapDto>(
                "/threat-temporal/hour-day-heatmap",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getMonthlyGrowth(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<MonthlyGrowthDto>(
                "/threat-temporal/monthly-growth",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getPeakActivity(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<PeakActivityDto>(
                "/threat-temporal/peak-activity",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getTimeOfDayPatterns(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<TimePeriodSeriesDto>(
                "/threat-temporal/time-of-day-patterns",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getWeekdayWeekendTrends(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<TimeSeriesDto>(
                "/threat-temporal/weekday-weekend-trends",
                params,
                accessToken ?? undefined
            )
        ).data;
    }

    static async getWeeklyDistribution(
        accessToken?: string,
        params?: TemporalTimeRangeParams
    ) {
        return (
            await apiClient.get<DayOfWeekDto>(
                "/threat-temporal/weekly-distribution",
                params,
                accessToken ?? undefined
            )
        ).data;
    }
}
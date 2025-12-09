import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  TimeSeriesDto,
  CampaignDurationDto,
  HourDayHeatmapDto,
  MonthlyGrowthDto,
  PeakActivityDto,
  TimePeriodSeriesDto,
  DayOfWeekDto,
} from "../types";

export class TenantTemporalAnalyticsService {
  static async fetch24HourPattern(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<TimeSeriesDto> {
    const path = `/tenant/${tenantId}/threat-temporal/24-hour-pattern`;
    return (
      await apiClient.get<TimeSeriesDto>(path, params, accessToken ?? undefined)
    ).data;
  }

  static async fetchCampaignDuration(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<CampaignDurationDto> {
    const path = `/tenant/${tenantId}/threat-temporal/campaign-duration`;
    return (
      await apiClient.get<CampaignDurationDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchHourDayHeatmap(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<HourDayHeatmapDto> {
    const path = `/tenant/${tenantId}/threat-temporal/hour-day-heatmap`;
    return (
      await apiClient.get<HourDayHeatmapDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchMonthlyGrowth(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<MonthlyGrowthDto> {
    const path = `/tenant/${tenantId}/threat-temporal/monthly-growth`;
    return (
      await apiClient.get<MonthlyGrowthDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchPeakActivity(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<PeakActivityDto> {
    const path = `/tenant/${tenantId}/threat-temporal/peak-activity`;
    return (
      await apiClient.get<PeakActivityDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchTimePeriodSeries(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<TimePeriodSeriesDto> {
    const path = `/tenant/${tenantId}/threat-temporal/time-period-series`;
    return (
      await apiClient.get<TimePeriodSeriesDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchDayOfWeek(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<DayOfWeekDto> {
    const path = `/tenant/${tenantId}/threat-temporal/day-of-week`;
    return (
      await apiClient.get<DayOfWeekDto>(path, params, accessToken ?? undefined)
    ).data;
  }

  static async fetchTimeOfDayPatterns(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<TimePeriodSeriesDto> {
    const path = `/tenant/${tenantId}/threat-temporal/time-of-day-patterns`;
    return (
      await apiClient.get<TimePeriodSeriesDto>(
        path,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async fetchWeekdayWeekendTrends(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<TimeSeriesDto> {
    const path = `/tenant/${tenantId}/threat-temporal/weekday-weekend-trends`;
    return (
      await apiClient.get<TimeSeriesDto>(path, params, accessToken ?? undefined)
    ).data;
  }

  static async fetchWeeklyDistribution(
    tenantId: string,
    params?: Record<string, any>,
    accessToken?: string
  ): Promise<DayOfWeekDto> {
    const path = `/tenant/${tenantId}/threat-temporal/weekly-distribution`;
    return (
      await apiClient.get<DayOfWeekDto>(path, params, accessToken ?? undefined)
    ).data;
  }
}

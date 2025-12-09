import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  IncidentSummaryDto,
  ResponseTimeMetricDto,
  SeverityDistributionDto,
} from "../types";

export class IncidentResponseService {
  static async getActiveIncidents(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<IncidentSummaryDto[]>(
        "/threat-incident/active-incidents",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getResponseTimeMetrics(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ResponseTimeMetricDto[]>(
        "/threat-incident/response-time-metrics",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSeverityDistribution(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<SeverityDistributionDto[]>(
        "/threat-incident/severity-distribution",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

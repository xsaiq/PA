import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  IncidentSummaryDto,
  ResponseTimeMetricDto,
  SeverityDistributionDto,
} from "../types";

export class TenantIncidentResponseService {
  static async getActiveIncidents(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<IncidentSummaryDto[]>(
        `/tenant/${tenantId}/threat-incident/active-incident-status`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getResponseTimeMetrics(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ResponseTimeMetricDto[]>(
        `/tenant/${tenantId}/threat-incident/response-time-metrics`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSeverityDistribution(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<SeverityDistributionDto[]>(
        `/tenant/${tenantId}/threat-incident/incident-severity-distribution`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

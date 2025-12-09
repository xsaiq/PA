import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { IncidentResponseService } from "../services/incident-response-service";
import type {
  IncidentSummaryDto,
  ResponseTimeMetricDto,
  SeverityDistributionDto,
} from "../types";

export const incidentResponseKeys = {
  all: ["incident-response"] as const,
  activeIncidents: (params: Record<string, unknown>) =>
    [...incidentResponseKeys.all, "active-incidents", params] as const,
  responseTimeMetrics: (params: Record<string, unknown>) =>
    [...incidentResponseKeys.all, "response-time-metrics", params] as const,
  severityDistribution: (params: Record<string, unknown>) =>
    [...incidentResponseKeys.all, "severity-distribution", params] as const,
};

export function useActiveIncidents(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: incidentResponseKeys.activeIncidents(params),
    queryFn: () =>
      IncidentResponseService.getActiveIncidents(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useResponseTimeMetrics(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: incidentResponseKeys.responseTimeMetrics(params),
    queryFn: () =>
      IncidentResponseService.getResponseTimeMetrics(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useSeverityDistribution(params: {
  start: string;
  end: string;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: incidentResponseKeys.severityDistribution(params),
    queryFn: () =>
      IncidentResponseService.getSeverityDistribution(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

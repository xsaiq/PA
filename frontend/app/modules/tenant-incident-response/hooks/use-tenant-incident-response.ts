import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantIncidentResponseService } from "../services/tenant-incident-response-service";
import type {
  IncidentSummaryDto,
  ResponseTimeMetricDto,
  SeverityDistributionDto,
} from "../types";

export const tenantIncidentResponseKeys = {
  all: ["tenant-incident-response"] as const,
  activeIncidents: (params: Record<string, unknown>) =>
    [...tenantIncidentResponseKeys.all, "active-incidents", params] as const,
  responseTimeMetrics: (params: Record<string, unknown>) =>
    [
      ...tenantIncidentResponseKeys.all,
      "response-time-metrics",
      params,
    ] as const,
  severityDistribution: (params: Record<string, unknown>) =>
    [
      ...tenantIncidentResponseKeys.all,
      "severity-distribution",
      params,
    ] as const,
};

export function useTenantActiveIncidents(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey: tenantIncidentResponseKeys
      .activeIncidents(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantIncidentResponseService.getActiveIncidents(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 2 * 60 * 1000,
  });
}

export function useTenantResponseTimeMetrics(params: {
  start: string;
  end: string;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey: tenantIncidentResponseKeys
      .responseTimeMetrics(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantIncidentResponseService.getResponseTimeMetrics(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 2 * 60 * 1000,
  });
}

export function useTenantSeverityDistribution(params: {
  start: string;
  end: string;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey: tenantIncidentResponseKeys
      .severityDistribution(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantIncidentResponseService.getSeverityDistribution(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 2 * 60 * 1000,
  });
}

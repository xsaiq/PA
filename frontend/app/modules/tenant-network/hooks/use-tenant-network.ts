import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantNetworkService } from "../services/tenant-network-service";
import type {
  AsnNetworkDto,
  CriticalPortTimePointDto,
  HighRiskIpDto,
  TargetedPortDto,
  ProtocolDistributionDto,
  ProtocolTrendDto,
  TargetedInfrastructureDto,
} from "../types";

export const tenantNetworkKeys = {
  all: ["tenant-network"] as const,
  asnNetwork: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "asn-network", params] as const,
  criticalPortTimeline: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "critical-port-timeline", params] as const,
  highRiskIps: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "high-risk-ips", params] as const,
  mostTargetedPorts: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "most-targeted-ports", params] as const,
  protocolDistribution: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "protocol-distribution", params] as const,
  protocolTrends: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "protocol-trends", params] as const,
  targetedInfrastructure: (params: Record<string, unknown>) =>
    [...tenantNetworkKeys.all, "targeted-infrastructure", params] as const,
};

export function useAsnNetwork(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<AsnNetworkDto[]>({
    queryKey: tenantNetworkKeys.asnNetwork(params).concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getAsnNetwork(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCriticalPortTimeline(params: {
  start: string;
  end: string;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CriticalPortTimePointDto[]>({
    queryKey: tenantNetworkKeys
      .criticalPortTimeline(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getCriticalPortTimeline(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useHighRiskIps(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<HighRiskIpDto[]>({
    queryKey: tenantNetworkKeys.highRiskIps(params).concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getHighRiskIps(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useMostTargetedPorts(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TargetedPortDto[]>({
    queryKey: tenantNetworkKeys
      .mostTargetedPorts(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getMostTargetedPorts(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useProtocolDistribution(params: {
  start: string;
  end: string;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ProtocolDistributionDto[]>({
    queryKey: tenantNetworkKeys
      .protocolDistribution(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getProtocolDistribution(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useProtocolTrends(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ProtocolTrendDto[]>({
    queryKey: tenantNetworkKeys.protocolTrends(params).concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getProtocolTrends(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useTargetedInfrastructure(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<TargetedInfrastructureDto[]>({
    queryKey: tenantNetworkKeys
      .targetedInfrastructure(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantNetworkService.getTargetedInfrastructure(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

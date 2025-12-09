import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { GlobalNetworkService } from "../services/global-network-service";
import type {
  AsnNetworkDto,
  CriticalPortTimePointDto,
  HighRiskIpDto,
  TargetedPortDto,
  ProtocolDistributionDto,
  ProtocolTrendDto,
  TargetedInfrastructureDto,
} from "../types";

export const globalNetworkKeys = {
  all: ["global-network"] as const,
  asnNetwork: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "asn-network", params] as const,
  criticalPortTimeline: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "critical-port-timeline", params] as const,
  highRiskIps: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "high-risk-ips", params] as const,
  mostTargetedPorts: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "most-targeted-ports", params] as const,
  protocolDistribution: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "protocol-distribution", params] as const,
  protocolTrends: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "protocol-trends", params] as const,
  targetedInfrastructure: (params: Record<string, unknown>) =>
    [...globalNetworkKeys.all, "targeted-infrastructure", params] as const,
};

export function useAsnNetwork(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.asnNetwork(params),
    queryFn: () =>
      GlobalNetworkService.getAsnNetwork(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCriticalPortTimeline(params: {
  start: string;
  end: string;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.criticalPortTimeline(params),
    queryFn: () =>
      GlobalNetworkService.getCriticalPortTimeline(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useHighRiskIps(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.highRiskIps(params),
    queryFn: () =>
      GlobalNetworkService.getHighRiskIps(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useMostTargetedPorts(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.mostTargetedPorts(params),
    queryFn: () =>
      GlobalNetworkService.getMostTargetedPorts(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useProtocolDistribution(params: {
  start: string;
  end: string;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.protocolDistribution(params),
    queryFn: () =>
      GlobalNetworkService.getProtocolDistribution(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useProtocolTrends(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.protocolTrends(params),
    queryFn: () =>
      GlobalNetworkService.getProtocolTrends(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useTargetedInfrastructure(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: globalNetworkKeys.targetedInfrastructure(params),
    queryFn: () =>
      GlobalNetworkService.getTargetedInfrastructure(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

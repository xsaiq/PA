import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  AsnNetworkDto,
  CriticalPortTimePointDto,
  HighRiskIpDto,
  TargetedPortDto,
  ProtocolDistributionDto,
  ProtocolTrendDto,
  TargetedInfrastructureDto,
} from "../types/index";

export class GlobalNetworkService {
  static async getAsnNetwork(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<AsnNetworkDto[]>(
        "/threat-network/asn-analysis",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCriticalPortTimeline(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CriticalPortTimePointDto[]>(
        "/threat-network/critical-port-timeline",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getHighRiskIps(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<HighRiskIpDto[]>(
        "/threat-network/high-risk-ips",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getMostTargetedPorts(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<TargetedPortDto[]>(
        "/threat-network/most-targeted-ports",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolDistribution(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ProtocolDistributionDto[]>(
        "/threat-network/protocol-distribution",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolTrends(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ProtocolTrendDto[]>(
        "/threat-network/protocol-trends",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTargetedInfrastructure(
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<TargetedInfrastructureDto[]>(
        "/threat-network/most-targeted-infrastructure",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

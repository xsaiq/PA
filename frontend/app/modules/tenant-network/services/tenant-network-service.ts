import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  AsnNetworkDto,
  CriticalPortTimePointDto,
  HighRiskIpDto,
  TargetedPortDto,
  ProtocolDistributionDto,
  ProtocolTrendDto,
  TargetedInfrastructureDto,
} from "../types";

export class TenantNetworkService {
  static async getAsnNetwork(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<AsnNetworkDto[]>(
        `/tenant/${tenantId}/threat-network/asn-network-analysis`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getCriticalPortTimeline(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<CriticalPortTimePointDto[]>(
        `/tenant/${tenantId}/threat-network/critical-port-timeline`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getHighRiskIps(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<HighRiskIpDto[]>(
        `/tenant/${tenantId}/threat-network/high-risk-ip-reputation`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getMostTargetedPorts(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<TargetedPortDto[]>(
        `/tenant/${tenantId}/threat-network/most-targeted-ports`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolDistribution(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ProtocolDistributionDto[]>(
        `/tenant/${tenantId}/threat-network/protocol-distribution`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProtocolTrends(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ProtocolTrendDto[]>(
        `/tenant/${tenantId}/threat-network/protocol-trends`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTargetedInfrastructure(
    tenantId: string,
    params: { start: string; end: string; limit: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<TargetedInfrastructureDto[]>(
        `/tenant/${tenantId}/threat-network/most-targeted-infrastructure`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

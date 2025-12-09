import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  ActorAsnDto,
  ActorCountryDistributionDto,
  ActorEvolutionDto,
  ActorPersistenceDto,
  ActorProfileDto,
  ActorSimilarityDto,
  ActorTtpDto,
} from "../types";

export class TenantActorAttributeService {
  static async getAsns(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorAsnDto[]>(
        `/tenant/${tenantId}/threat-actors/asn`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getDistributionByCountry(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorCountryDistributionDto[]>(
        `/tenant/${tenantId}/threat-actors/distribution-by-country`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getEvolution(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorEvolutionDto[]>(
        `/tenant/${tenantId}/threat-actors/evolution`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getPersistence(
    tenantId: string,
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorPersistenceDto[]>(
        `/tenant/${tenantId}/threat-actors/persistence`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProfiles(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorProfileDto[]>(
        `/tenant/${tenantId}/threat-actors/profiles`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSimilarity(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorSimilarityDto[]>(
        `/tenant/${tenantId}/threat-actors/similarity`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTtpProfile(
    tenantId: string,
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorTtpDto[]>(
        `/tenant/${tenantId}/threat-actors/ttp`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getActivityTimeline(
    tenantId: string,
    params: { start: string; end: string; interval: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<any[]>(
        `/tenant/${tenantId}/threat-actors/activity-timeline`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

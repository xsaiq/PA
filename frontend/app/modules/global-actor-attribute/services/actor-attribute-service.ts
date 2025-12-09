// NOTE: apiClient.get<T> returns ApiResponse<T>, so pass the payload type T here
import { apiClient } from "~/modules/shared/utils/api-client";
import type {
  ActorAsnDto,
  ActorCountryDistributionDto,
  ActorEvolutionDto,
  ActorPersistenceDto,
  ActorProfileDto,
  ActorSimilarityDto,
  ActorTtpDto,
  // ActorActivityTimelineDto,
} from "../types";

export class ActorAttributeService {
  static async getAsns(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorAsnDto[]>(
        "/threat-actors/asns",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getDistributionByCountry(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorCountryDistributionDto[]>(
        "/threat-actors/distribution-by-country",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getEvolution(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorEvolutionDto[]>(
        "/threat-actors/evolution",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getPersistence(
    params: { start: string; end: string },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorPersistenceDto[]>(
        "/threat-actors/persistence",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getProfiles(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorProfileDto[]>(
        "/threat-actors/profiles",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSimilarity(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorSimilarityDto[]>(
        "/threat-actors/similarity",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getTtpProfile(
    params: { start: string; end: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<ActorTtpDto[]>(
        "/threat-actors/ttp-profile",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getActivityTimeline(
    params: { start: string; end: string; interval: string; limit?: number },
    accessToken?: string
  ) {
    return (
      await apiClient.get<any[]>(
        "/threat-actors/activity-timeline",
        params,
        accessToken ?? undefined
      )
    ).data;
  }
}

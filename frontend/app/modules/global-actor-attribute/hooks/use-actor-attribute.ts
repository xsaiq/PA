import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { ActorAttributeService } from "../services/actor-attribute-service";
import type {
  ActorAsnDto,
  ActorCountryDistributionDto,
  ActorEvolutionDto,
  ActorPersistenceDto,
  ActorProfileDto,
  ActorSimilarityDto,
  ActorTtpDto,
} from "../types";

export const actorAttributeKeys = {
  all: ["actor-attribute"] as const,
  asns: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "asns", params] as const,
  distributionByCountry: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "distribution-by-country", params] as const,
  evolution: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "evolution", params] as const,
  persistence: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "persistence", params] as const,
  profiles: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "profiles", params] as const,
  similarity: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "similarity", params] as const,
  ttp: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "ttp", params] as const,
  activityTimeline: (params: Record<string, unknown>) =>
    [...actorAttributeKeys.all, "activity-timeline", params] as const,
};

export function useActorAsns(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.asns(params),
    queryFn: () =>
      ActorAttributeService.getAsns(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorDistributionByCountry(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.distributionByCountry(params),
    queryFn: () =>
      ActorAttributeService.getDistributionByCountry(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorEvolution(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.evolution(params),
    queryFn: () =>
      ActorAttributeService.getEvolution(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorPersistence(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.persistence(params),
    queryFn: () =>
      ActorAttributeService.getPersistence(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorProfiles(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.profiles(params),
    queryFn: () =>
      ActorAttributeService.getProfiles(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorSimilarity(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.similarity(params),
    queryFn: () =>
      ActorAttributeService.getSimilarity(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorTtpProfile(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.ttp(params),
    queryFn: () =>
      ActorAttributeService.getTtpProfile(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useActorActivityTimeline(params: {
  start: string;
  end: string;
  interval: string;
  limit?: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: actorAttributeKeys.activityTimeline(params),
    queryFn: () =>
      ActorAttributeService.getActivityTimeline(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

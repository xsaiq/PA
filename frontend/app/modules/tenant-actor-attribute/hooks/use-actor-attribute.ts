import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantActorAttributeService } from "../services/actor-attribute-service";
import type {
  ActorAsnDto,
  ActorCountryDistributionDto,
  ActorEvolutionDto,
  ActorPersistenceDto,
  ActorProfileDto,
  ActorSimilarityDto,
  ActorTtpDto,
} from "../types";

export const tenantActorAttributeKeys = {
  all: ["tenant-actor-attribute"] as const,
  asns: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "asns", params] as const,
  distributionByCountry: (params: Record<string, unknown>) =>
    [
      ...tenantActorAttributeKeys.all,
      "distribution-by-country",
      params,
    ] as const,
  evolution: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "evolution", params] as const,
  persistence: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "persistence", params] as const,
  profiles: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "profiles", params] as const,
  similarity: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "similarity", params] as const,
  ttp: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "ttp", params] as const,
  activityTimeline: (params: Record<string, unknown>) =>
    [...tenantActorAttributeKeys.all, "activity-timeline", params] as const,
};

export function useActorAsns(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorAsnDto[]>({
    queryKey: tenantActorAttributeKeys.asns(params).concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getAsns(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorDistributionByCountry(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorCountryDistributionDto[]>({
    queryKey: tenantActorAttributeKeys
      .distributionByCountry(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getDistributionByCountry(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorEvolution(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorEvolutionDto[]>({
    queryKey: tenantActorAttributeKeys
      .evolution(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getEvolution(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorPersistence(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorPersistenceDto[]>({
    queryKey: tenantActorAttributeKeys
      .persistence(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getPersistence(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorProfiles(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorProfileDto[]>({
    queryKey: tenantActorAttributeKeys.profiles(params).concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getProfiles(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorSimilarity(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorSimilarityDto[]>({
    queryKey: tenantActorAttributeKeys
      .similarity(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getSimilarity(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorTtpProfile(params: {
  start: string;
  end: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<ActorTtpDto[]>({
    queryKey: tenantActorAttributeKeys.ttp(params).concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getTtpProfile(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useActorActivityTimeline(params: {
  start: string;
  end: string;
  interval: string;
  limit?: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<any[]>({
    queryKey: tenantActorAttributeKeys
      .activityTimeline(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantActorAttributeService.getActivityTimeline(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

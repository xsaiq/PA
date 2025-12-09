import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantGeographicService } from "../services/geographic-service";
import type {
  CategoryCountryTrendPointDto,
  CountryAsnCorrelationDto,
  CountryAttackTrendPointDto,
  CountryAttackRankingDto,
  CrossBorderFlowDto,
  RegionalTimeBucketDto,
} from "../types";

export const tenantGeographicKeys = {
  all: ["tenant-geographic-intelligence"] as const,
  topCountriesCategoryTrend: (params: Record<string, unknown>) =>
    [
      ...tenantGeographicKeys.all,
      "top-countries-category-trend",
      params,
    ] as const,
  countryAsnCorrelation: (params: Record<string, unknown>) =>
    [...tenantGeographicKeys.all, "country-asn-correlation", params] as const,
  countryAttackTrends: (params: Record<string, unknown>) =>
    [...tenantGeographicKeys.all, "country-attack-trends", params] as const,
  countryRankings: (params: Record<string, unknown>) =>
    [...tenantGeographicKeys.all, "country-rankings", params] as const,
  crossBorderFlows: (params: Record<string, unknown>) =>
    [...tenantGeographicKeys.all, "cross-border-flows", params] as const,
  regionalTimeActivity: (params: Record<string, unknown>) =>
    [...tenantGeographicKeys.all, "regional-time-activity", params] as const,
};

export function useTopCountriesCategoryTrend(params: {
  start: string;
  end: string;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CategoryCountryTrendPointDto[]>({
    queryKey: tenantGeographicKeys
      .topCountriesCategoryTrend(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getTopCountriesCategoryTrend(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCountryAsnCorrelation(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CountryAsnCorrelationDto[]>({
    queryKey: tenantGeographicKeys
      .countryAsnCorrelation(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getCountryAsnCorrelation(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCountryAttackTrends(params: { start: string; end: string }) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CountryAttackTrendPointDto[]>({
    queryKey: tenantGeographicKeys
      .countryAttackTrends(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getCountryAttackTrends(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCountryRankings(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CountryAttackRankingDto[]>({
    queryKey: tenantGeographicKeys
      .countryRankings(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getCountryRankings(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useCrossBorderFlows(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<CrossBorderFlowDto[]>({
    queryKey: tenantGeographicKeys
      .crossBorderFlows(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getCrossBorderFlows(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

export function useRegionalTimeActivity(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery<RegionalTimeBucketDto[]>({
    queryKey: tenantGeographicKeys
      .regionalTimeActivity(params)
      .concat(tenantId as any),
    queryFn: () =>
      TenantGeographicService.getRegionalTimeActivity(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
    enabled: !isInitialLoading && !!tenantId,
  });
}

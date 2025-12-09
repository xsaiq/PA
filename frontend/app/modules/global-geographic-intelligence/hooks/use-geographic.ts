import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { GeographicService } from "../services/geographic-service";
import type {
  CategoryCountryTrendPointDto,
  CountryAsnCorrelationDto,
  CountryAttackTrendPointDto,
  CountryAttackRankingDto,
  CrossBorderFlowDto,
  RegionalTimeBucketDto,
} from "../types";

export const geographicKeys = {
  all: ["global-geographic-intelligence"] as const,
  topCountriesCategoryTrend: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "top-countries-category-trend", params] as const,
  countryAsnCorrelation: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "country-asn-correlation", params] as const,
  countryAttackTrends: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "country-attack-trends", params] as const,
  countryRankings: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "country-rankings", params] as const,
  crossBorderFlows: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "cross-border-flows", params] as const,
  regionalTimeActivity: (params: Record<string, unknown>) =>
    [...geographicKeys.all, "regional-time-activity", params] as const,
};

export function useTopCountriesCategoryTrend(params: {
  start: string;
  end: string;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.topCountriesCategoryTrend(params),
    queryFn: () =>
      GeographicService.getTopCountriesCategoryTrend(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCountryAsnCorrelation(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.countryAsnCorrelation(params),
    queryFn: () =>
      GeographicService.getCountryAsnCorrelation(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCountryAttackTrends(params: { start: string; end: string }) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.countryAttackTrends(params),
    queryFn: () =>
      GeographicService.getCountryAttackTrends(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCountryRankings(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.countryRankings(params),
    queryFn: () =>
      GeographicService.getCountryRankings(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCrossBorderFlows(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.crossBorderFlows(params),
    queryFn: () =>
      GeographicService.getCrossBorderFlows(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
  });
}

export function useRegionalTimeActivity(params: {
  start: string;
  end: string;
  limit: number;
}) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: geographicKeys.regionalTimeActivity(params),
    queryFn: () =>
      GeographicService.getRegionalTimeActivity(
        params,
        accessToken ?? undefined
      ),
    staleTime: 2 * 60 * 1000,
  });
}

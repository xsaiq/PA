import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantCountryService } from "../services/country-service";
import type { CountryDto } from "../types/country-dto";
import type { PaginationParam } from "~/modules/shared/types";

export const tenantCountryKeys = {
  all: () => ["tenant-countries"] as const,
  list: (tenantId?: string) =>
    [...tenantCountryKeys.all(), "list", tenantId] as const,
  detail: (tenantId: string, id: string) =>
    [...tenantCountryKeys.all(), "detail", tenantId, id] as const,
};

export function useTenantCountriesPagination(params: PaginationParam) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: tenantCountryKeys.list(tenantId),
    queryFn: () =>
      TenantCountryService.getCountriesPagination(
        accessToken,
        tenantId,
        params
      ),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import type { PaginationParam } from "~/modules/shared/types";
import { TenantAsnRegistryService } from "../services/asn-registry-service";
import type { AsnRegistryDto } from "../types/asn-registry-dto";

export const tenantAsnKeys = {
  all: () => ["tenant-asns"] as const,
  list: (tenantId?: string) =>
    [...tenantAsnKeys.all(), "list", tenantId] as const,
  detail: (tenantId: string, id: string) =>
    [...tenantAsnKeys.all(), "detail", tenantId, id] as const,
};

export function useTenantAsnPagination(params: PaginationParam) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: tenantAsnKeys.list(tenantId),
    queryFn: () =>
      TenantAsnRegistryService.getAsnPagination(accessToken, tenantId, params),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

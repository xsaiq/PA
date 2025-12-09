import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import type { PaginationParam } from "~/modules/shared/types";
import { TenantProtocolService } from "../services/protocol-service";
import { toast } from "sonner";

export const protocolKeys = {
  all: () => ["tenant-protocols"] as const,
  list: (tenantId?: string) =>
    [...protocolKeys.all(), "list", tenantId] as const,
  detail: (tenantId: string, id: string) =>
    [...protocolKeys.all(), "detail", tenantId, id] as const,
};

export function useProtocolPagination(params: PaginationParam) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: protocolKeys.list(tenantId),
    queryFn: () =>
      TenantProtocolService.getProtocolPagination(
        accessToken,
        tenantId,
        params
      ),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

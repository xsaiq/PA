import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantPermissionService } from "../services/permission-service";

export const tenantPermissionKeys = {
  all: ["tenant-permissions"] as const,
  list: (tenantId?: string) =>
    [...tenantPermissionKeys.all, "list", tenantId] as const,
};

export interface PermissionsListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  [key: string]: any;
}

export function usePermissionsList(params: PermissionsListParams = {}) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: [...tenantPermissionKeys.list(tenantId), params],
    queryFn: () =>
      TenantPermissionService.getPermissions(accessToken, tenantId),
    enabled: !!accessToken && !!tenantId,
    staleTime: 1000 * 60 * 5,
  });
}

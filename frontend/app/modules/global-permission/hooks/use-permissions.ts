import { useQuery } from "@tanstack/react-query";
import { useAuth } from "~/global-auth/hooks";
import { PermissionService } from "../services/permission-service";

export const permissionKeys = {
  all: ["permissions"] as const,
  list: () => [...permissionKeys.all, "list"] as const,
};

export interface PermissionsListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  [key: string]: any;
}

export function usePermissionsList(params: PermissionsListParams = {}) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: [...permissionKeys.list(), params],
    queryFn: () => PermissionService.getPermissions(accessToken),
    enabled: !!accessToken,
    staleTime: 1000 * 60 * 5,
  });
}

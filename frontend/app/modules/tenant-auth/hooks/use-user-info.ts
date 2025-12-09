import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "./use-auth";
import { TenantUserInfoService } from "../services/user-info-service";
import { useTenantId } from "./use-tenant-id";

export const userInfoKeys = {
  all: ["tenant-user-info"] as const,
};

export function useUserInfo() {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  const query = useQuery({
    queryKey: [...userInfoKeys.all, tenantId],
    queryFn: () =>
      TenantUserInfoService.fetchUserInfo(
        tenantId as string,
        accessToken ?? undefined
      ),
    enabled: !!tenantId && !!accessToken,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
  return query;
}

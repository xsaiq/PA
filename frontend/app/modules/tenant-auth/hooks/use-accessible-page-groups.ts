import { useQuery } from "@tanstack/react-query";
import { useTenantAuth } from "./use-auth";
import { TenantPageService } from "../services/page-service";
import { useTenantId, useTenantIdStore } from "./use-tenant-id";

export const accessiblePageGroupsKeys = {
  all: ["tenant-accessiblePageGroups"] as const,
  lists: () => [...accessiblePageGroupsKeys.all, "list"] as const,
  list: () => [...accessiblePageGroupsKeys.lists(), "me"] as const,
};

export function useAccessiblePageGroups() {
  const { accessToken } = useTenantAuth();
  const { getTenantId } = useTenantIdStore();
  const tenantIdVal = useTenantId();
  const tenantId = tenantIdVal ?? getTenantId();

  const query = useQuery({
    queryKey: [...accessiblePageGroupsKeys.list(), tenantId],
    queryFn: async () =>
      await TenantPageService.GetAccessiblePageGroups(
        tenantId as string,
        accessToken ?? undefined
      ),
    enabled: !!accessToken && !!tenantId,
    staleTime: 10 * 60 * 1000,
    refetchOnMount: "always",
    select: (groups) =>
      groups.map((g) => ({
        ...g,
        pages: g.pages.map((p) => ({
          ...p,
          path:
            typeof p.path === "string"
              ? p.path.replace("{tenantId}", tenantId as string)
              : p.path,
        })),
      })),
  });
  return query;
}

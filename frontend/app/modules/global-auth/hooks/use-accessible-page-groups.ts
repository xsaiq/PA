import { useQuery, queryOptions } from "@tanstack/react-query";
import { useAuth } from "./use-auth";
import { PageService } from "../services/page-service";

export const accessiblePageGroupsKeys = {
  all: ["accessiblePageGroups"] as const,
  lists: () => [...accessiblePageGroupsKeys.all, "list"] as const,
  list: () => [...accessiblePageGroupsKeys.lists(), "me"] as const,
};

export function useAccessiblePageGroups() {
  const { accessToken } = useAuth();

  const query = useQuery({
    queryKey: [...accessiblePageGroupsKeys.list()],
    queryFn: async () =>
      await PageService.GetAccessiblePageGroups(accessToken ?? undefined),
    enabled: !!accessToken,
    staleTime: 10 * 60 * 1000,
    refetchOnMount: "always",
  });

  return query;
}

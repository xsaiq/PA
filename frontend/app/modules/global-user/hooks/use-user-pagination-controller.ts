import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { UserDto } from "../types";
import type {
  PaginationController,
  SortDirection,
  TableFilter,
} from "~/modules/shared/types";
import { useUsersPagination, usersKeys } from "./use-user";
import type { userPaginationParam } from "../types";

export function useUsersPaginationController(): PaginationController<UserDto> {
  const queryClient = useQueryClient();

  // Keep filters as separate state since they're UI-specific
  const [filters, setFilters] = React.useState<Array<TableFilter<UserDto>>>([]);

  // Get current query data to extract current params
  const getCurrentParams = React.useCallback((): userPaginationParam => {
    const queries = queryClient.getQueryCache().getAll();
    const userQuery = queries.find(
      (query) =>
        query.queryKey[0] === "users" &&
        query.queryKey[1] === "list" &&
        query.queryKey[2]
    );

    if (userQuery && userQuery.queryKey[2]) {
      return userQuery.queryKey[2] as userPaginationParam;
    }

    // Default params if no query found
    return {
      page: 1,
      pageSize: 10,
      search: undefined,
      sortBy: undefined,
      sortDirection: "desc",
      isSuspended: undefined,
    };
  }, [queryClient]);

  const [currentParams, setCurrentParams] =
    React.useState<userPaginationParam>(getCurrentParams);

  // Update params and invalidate query
  const updateParams = React.useCallback(
    (newParams: Partial<userPaginationParam>) => {
      const updatedParams = { ...currentParams, ...newParams };
      setCurrentParams(updatedParams);

      // Invalidate and refetch with new params
      queryClient.invalidateQueries({
        queryKey: usersKeys.listPage(updatedParams),
      });
    },
    [currentParams, queryClient]
  );

  // Extract filter logic for suspended users
  const isSuspendedFilter = React.useMemo(() => {
    const f = filters.find((x) => x.key === "isSuspended");
    if (!f) return undefined;
    const values = Array.isArray(f.value) ? f.value : [f.value];
    const normalized = values.map((v: any) =>
      typeof v === "string" ? v : String(v)
    );
    const set = new Set(normalized);
    if (set.has("active") && set.has("inactive")) return undefined;
    if (set.has("inactive")) return true;
    if (set.has("active")) return false;
    if (values.length === 1 && typeof values[0] === "boolean")
      return values[0] as boolean;
    return undefined;
  }, [filters]);

  const { data, isLoading } = useUsersPagination({
    ...currentParams,
    isSuspended: isSuspendedFilter,
  });

  return {
    data: data?.items ?? [],
    totalItems: data?.totalItems ?? 0,
    page: currentParams.page || 1,
    pageSize: currentParams.pageSize || 10,
    loading: isLoading,
    search: currentParams.search || "",
    sortKey: (currentParams.sortBy as keyof UserDto) || null,
    sortDirection: currentParams.sortDirection || null,
    filters: (currentParams as any).filters || [],
    setPage: (page: number) => updateParams({ page }),
    setPageSize: (size: number) => updateParams({ pageSize: size, page: 1 }),
    setSearch: (val: string) =>
      updateParams({ search: val || undefined, page: 1 }),
    setSort: (key: keyof UserDto | null, direction: SortDirection) => {
      updateParams({
        sortBy: direction && key ? String(key) : undefined,
        sortDirection: direction || undefined,
        page: 1,
      });
    },
    setFilters: (next: Array<TableFilter<UserDto>>) => {
      setFilters(next);
      updateParams({ page: 1 });
    },
  };
}

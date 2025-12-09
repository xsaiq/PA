import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { TenantUserDto } from "../types";
import type {
  PaginationController,
  SortDirection,
  TableFilter,
} from "~/modules/shared/types";
import { useUsersPagination, tenantUsersKeys } from "./use-tenant-user";
import type { tenantUserPaginationParam } from "../types";

export function useUsersPaginationController(): PaginationController<TenantUserDto> {
  const queryClient = useQueryClient();

  const [filters, setFilters] = React.useState<
    Array<TableFilter<TenantUserDto>>
  >([]);

  const getCurrentParams = React.useCallback((): tenantUserPaginationParam => {
    const queries = queryClient.getQueryCache().getAll();
    const userQuery = queries.find(
      (query) =>
        query.queryKey[0] === "tenant-users" &&
        query.queryKey[1] === "list" &&
        query.queryKey[2]
    );

    if (userQuery && userQuery.queryKey[2]) {
      return userQuery.queryKey[2] as tenantUserPaginationParam;
    }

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
    React.useState<tenantUserPaginationParam>(getCurrentParams);

  const updateParams = React.useCallback(
    (newParams: Partial<tenantUserPaginationParam>) => {
      const updatedParams = { ...currentParams, ...newParams };
      setCurrentParams(updatedParams);

      queryClient.invalidateQueries({
        queryKey: tenantUsersKeys.listPage(
          updatedParams as any,
          updatedParams as any
        ),
      });
    },
    [currentParams, queryClient]
  );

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
    sortKey: (currentParams.sortBy as keyof TenantUserDto) || null,
    sortDirection:
      (currentParams.sortDirection as SortDirection | undefined) || undefined,
    filters: (currentParams as any).filters || [],
    setPage: (page: number) => updateParams({ page }),
    setPageSize: (size: number) => updateParams({ pageSize: size, page: 1 }),
    setSearch: (val: string) =>
      updateParams({ search: val || undefined, page: 1 }),
    setSort: (key: keyof TenantUserDto | null, direction: SortDirection) => {
      updateParams({
        sortBy: direction && key ? String(key) : undefined,
        sortDirection: direction || undefined,
        page: 1,
      });
    },
    setFilters: (next: Array<TableFilter<TenantUserDto>>) => {
      setFilters(next);
      updateParams({ page: 1 });
    },
  };
}

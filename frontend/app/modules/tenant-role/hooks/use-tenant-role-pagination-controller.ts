import React from "react";
import type { RoleDto } from "../types";
import { useTenantRolesPagination } from "./use-tenant-role";
import type {
  PaginationController,
  SortDirection,
} from "~/modules/shared/types";

export function useTenantRolesPaginationController(): PaginationController<RoleDto> {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [search, setSearch] = React.useState<string>("");
  const [sortKey, setSortKey] = React.useState<keyof RoleDto | null>(null);
  const [sortDirection, setSortDirection] =
    React.useState<SortDirection>("asc");

  const { data, isLoading } = useTenantRolesPagination({
    page,
    pageSize,
    search: search || undefined,
    sortBy: sortKey ? String(sortKey) : undefined,
    sortDirection: sortDirection || "desc",
  });

  return {
    data: data?.items ?? [],
    totalItems: data?.totalItems ?? 0,
    page,
    pageSize,
    loading: isLoading,
    search,
    sortKey,
    sortDirection,
    setPage,
    setPageSize: (size) => {
      setPageSize(size);
      setPage(1);
    },
    setSearch: (val) => {
      setSearch(val);
      setPage(1);
    },
    setSort: (key, direction) => {
      setSortKey(direction ? key : null);
      setSortDirection(direction);
      setPage(1);
    },
  };
}

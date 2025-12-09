import React from "react";
import { useTenantsPagination } from "./use-tenant";
import type { TenantDto } from "../types";
import type {
  PaginationController,
  SortDirection,
} from "~/modules/shared/types";

export function useTenantsPaginationController(): PaginationController<TenantDto> {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [search, setSearch] = React.useState<string>("");
  const [sortKey, setSortKey] = React.useState<keyof TenantDto | null>(null);
  const [sortDirection, setSortDirection] =
    React.useState<SortDirection>("asc");
  const [isActive, setIsActive] = React.useState<boolean | undefined>(
    undefined
  );

  const { data, isLoading } = useTenantsPagination({
    page,
    pageSize,
    search: search || undefined,
    sortBy: sortKey ? String(sortKey) : undefined,
    sortDirection: sortDirection || "desc",
    isActive,
  });

  return {
    data: data?.data?.items ?? [],
    totalItems: data?.data?.totalItems ?? 0,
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

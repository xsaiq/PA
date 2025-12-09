import React from "react";
import { useProtocolPagination } from "./use-protocol";
import type { ProtocolDto } from "../types";

export function useProtocolPaginationController() {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [search, setSearch] = React.useState<string>("");
  const [sortKey, setSortKey] = React.useState<keyof ProtocolDto | null>(null);
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">(
    "asc"
  );

  const { data, isLoading } = useProtocolPagination({
    page,
    pageSize,
    search: search || undefined,
    sortBy: sortKey ? String(sortKey) : undefined,
    sortDirection,
  });

  return {
    data: data?.data.items ?? [],
    totalItems: data?.data.totalItems ?? 0,
    page,
    pageSize,
    loading: isLoading,
    search,
    sortKey,
    sortDirection,
    setPage,
    setPageSize: (size: number) => {
      setPageSize(size);
      setPage(1);
    },
    setSearch: (val: string) => {
      setSearch(val);
      setPage(1);
    },
    setSort: (
      key: keyof ProtocolDto | null,
      direction: "asc" | "desc" | null
    ) => {
      setSortKey(direction ? key : null);
      setSortDirection(direction ?? "asc");
      setPage(1);
    },
  };
}

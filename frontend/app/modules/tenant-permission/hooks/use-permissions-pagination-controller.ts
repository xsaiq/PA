import { useState } from "react";
import { usePermissionsList } from "./use-permissions";
import type {
  PaginationController,
  SortDirection,
} from "~/modules/shared/types";

export function usePermissionsPaginationController(): PaginationController<any> {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<keyof any | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
    null
  );
  const [filters, setFilters] = useState<any[]>([]);

  const { data, isLoading, error } = usePermissionsList();
  const allItems = Array.isArray(data) ? data : (data ?? []);

  const filtered = allItems.filter((perm) => {
    if (!search) return true;
    return (
      perm.resourceCode?.toLowerCase().includes(search.toLowerCase()) ||
      perm.actionCode?.toLowerCase().includes(search.toLowerCase()) ||
      perm.resource?.name?.toLowerCase().includes(search.toLowerCase()) ||
      perm.action?.name?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalItems = filtered.length;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return {
    data: paginated,
    totalItems,
    page,
    pageSize,
    loading: isLoading,
    search,
    sortKey,
    sortDirection,
    filters,
    setPage,
    setPageSize,
    setSearch,
    setSort: (key: keyof any, direction: SortDirection) => {
      setSortKey(() => key);
      setSortDirection(() => direction);
    },
    setSorts: () => {},
    setFilters,
  };
}

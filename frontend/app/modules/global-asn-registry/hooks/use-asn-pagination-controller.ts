import { useAsnList } from "./use-asn";
import { useState } from "react";

export function useAsnPaginationController() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const { data, isLoading, refetch } = useAsnList({ page, pageSize, search });
  const items = data?.items ?? [];
  const totalItems = data?.totalItems ?? 0;

  return {
    data: items,
    totalItems,
    page,
    setPage,
    pageSize,
    setPageSize,
    search,
    setSearch,
    loading: isLoading,
    refetch,
  };
}

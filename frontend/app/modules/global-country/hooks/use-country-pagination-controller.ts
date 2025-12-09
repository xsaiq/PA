import { useState } from "react";
import { useCountriesPagination, useCreateCountry } from "./use-country";
import type { CountryDto } from "../types";
import type { PaginationParam } from "~/modules/shared/types";

export function useCountryTableController() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<string | undefined>(undefined);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const params: PaginationParam = {
    page,
    pageSize,
    search,
    sortBy,
    sortDirection: sortDirection ?? undefined,
  };

  const { data, isLoading, error } = useCountriesPagination(params);
  const items: CountryDto[] = data?.items ?? [];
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
    sortKey: sortBy as keyof CountryDto | null | undefined,
    setSort: (
      key: keyof CountryDto | null | undefined,
      direction: "asc" | "desc" | null
    ) => {
      setSortBy(key ? String(key) : undefined);
      setSortDirection(direction ?? "asc");
    },
    sortDirection,
    loading: isLoading,
    error,
  };
}

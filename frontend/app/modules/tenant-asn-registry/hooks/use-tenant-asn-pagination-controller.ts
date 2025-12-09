import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import type { PaginationController } from "~/modules/shared/types";
import { useTenantAsnPagination, tenantAsnKeys } from "./use-tenant-asn";
import type { PaginationParam } from "~/modules/shared/types";

export function useTenantAsnPaginationController(
  initialParams?: PaginationParam
): PaginationController<AsnRegistryDto> {
  const queryClient = useQueryClient();

  const getCurrentParams = React.useCallback((): PaginationParam => {
    const queries = queryClient.getQueryCache().getAll();
    const theQuery = queries.find(
      (q) =>
        q.queryKey[0] === "tenant-asns" &&
        q.queryKey[1] === "list" &&
        q.queryKey[2]
    );

    if (theQuery && theQuery.queryKey[2]) {
      return theQuery.queryKey[2] as PaginationParam;
    }

    return {
      page: 1,
      pageSize: 10,
      search: undefined,
      ...(initialParams || {}),
    };
  }, [queryClient, initialParams]);

  const [currentParams, setCurrentParams] =
    React.useState<PaginationParam>(getCurrentParams);

  const updateParams = React.useCallback(
    (newParams: Partial<PaginationParam>) => {
      const updated = { ...currentParams, ...newParams };
      setCurrentParams(updated);
      queryClient.invalidateQueries({ queryKey: tenantAsnKeys.list() });
    },
    [currentParams, queryClient]
  );

  const { data, isLoading } = useTenantAsnPagination(currentParams);

  return {
    data: (data as any)?.data?.items ?? [],
    totalItems: (data as any)?.data?.totalItems ?? 0,
    page: currentParams.page || 1,
    pageSize: currentParams.pageSize || 10,
    loading: isLoading,
    search: currentParams.search || "",
    setPage: (page: number) => updateParams({ page }),
    setPageSize: (size: number) => updateParams({ pageSize: size, page: 1 }),
    setSearch: (val: string) =>
      updateParams({ search: val || undefined, page: 1 }),
  };
}

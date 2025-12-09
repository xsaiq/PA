export type SortDirection = "asc" | "desc" | null;

export type TableFilter<T> = {
  key: keyof T;
  value: unknown | unknown[];
  operator?: "eq" | "in";
};

export interface PaginationController<T> {
  data: T[];
  totalItems: number;
  page: number;
  pageSize: number;
  loading: boolean;
  search?: string;
  sortKey?: keyof T | null;
  sortDirection?: SortDirection;
  filters?: Array<TableFilter<T>>;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setSearch?: (search: string) => void;
  setSort?: (key: keyof T, direction: SortDirection) => void;
  setSorts?: (
    sorts: Array<{ key: keyof T; direction: Exclude<SortDirection, null> }>
  ) => void;
  setFilters?: (filters: Array<TableFilter<T>>) => void;
}

export type UsePaginationController<T> = () => PaginationController<T>;

export interface tenantUserPaginationParam {
  page: number;
  pageSize: number;
  search?: string | null;
  sortBy?: string | null;
  sortDirection: string;
  isSuspended?: boolean | null;
}

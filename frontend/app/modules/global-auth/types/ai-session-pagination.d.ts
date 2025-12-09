export interface AiSessionPaginationParams {
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: string;
  sortDirection: string;
}

export interface AiSessionPaginationItem {
  id: string;
  sessionTitle: string;
  startedAt: string;
  lastActivityAt: string;
}

export interface AiSessionPaginationResponse {
  items: AiSessionPaginationItem[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

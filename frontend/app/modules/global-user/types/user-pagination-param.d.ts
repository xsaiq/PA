import type { PaginationParam } from "~/modules/shared/types";

export interface userPaginationParam extends PaginationParam {
  isSuspended?: boolean;
}

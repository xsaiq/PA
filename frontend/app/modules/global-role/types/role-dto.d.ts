import type { PermissionDto } from "~/modules/global-permission/types";
import type { PageGroupDto } from "~/modules/global-auth/types/page-group-dto";
import type { BaseDto } from "~/modules/shared/types";

export interface RoleDto extends BaseDto {
  name: string;
  description?: string;
  permissions?: PermissionDto[];
  accessiblePageGroups?: PageGroupDto[];
}

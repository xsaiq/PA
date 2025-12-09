import type { PermissionDto } from "~/modules/global-permission/types";
import type { PageGroupDto } from "~/modules/global-auth/types/page-group-dto";
import type { BaseDto } from "~/modules/shared/types";

export interface RoleDto extends BaseDto {
  id?: string;
  name: string;
  description?: string | null;
  isStatic?: boolean;
  permissions?: PermissionDto[];
  accessiblePageGroups?: PageGroupDto[];
}

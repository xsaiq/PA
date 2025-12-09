import type { RoleDto } from "~/modules/global-role/types";
import type { BaseDto } from "~/modules/shared/types";

export interface UserDto extends BaseDto {
  username?: string | null;
  email?: string | null;
  name: string;
  isSuspended?: boolean;
  roles?: RoleDto[];
}

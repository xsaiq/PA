import type { BaseDto } from "~/modules/shared/types";
import type { ResourceDto } from "./resource-dto";
import type { ActionDto } from "./action-dto";

export interface PermissionDto extends BaseDto {
  resourceId: string;
  actionId: string;
  resourceCode: string;
  actionCode: string;
  resource: ResourceDto;
  action: ActionDto;
}

import { BaseDto } from "~/modules/shared/types";

export interface PageDto extends BaseDto {
  parentId?: string | null;
  pageGroupId: string;
  code: string;
  name: string;
  path: string;
}

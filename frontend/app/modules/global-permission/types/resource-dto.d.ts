import type { BaseDto } from "~/modules/shared/types";

export interface ResourceDto extends BaseDto {
  code: string;
  name: string;
  description: string;
}

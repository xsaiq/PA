import type { BaseDto } from "~/modules/shared/types";

export interface ActionDto extends BaseDto {
  code: string;
  name: string;
  description: string;
}

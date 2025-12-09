import type { BaseDto } from "~/shared/types";

export interface CountryDto extends BaseDto {
  code: string;
  name: string;
}

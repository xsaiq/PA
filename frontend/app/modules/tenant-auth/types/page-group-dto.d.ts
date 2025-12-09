import { BaseDto } from "~/modules/shared/types";
import { PageDto } from "./page-dto";

export interface PageGroupDto extends BaseDto {
  code: string;
  name: string;
  icon: string;
  pages: PageDto[];
}

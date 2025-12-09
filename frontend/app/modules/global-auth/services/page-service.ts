import { apiClient } from "~/modules/shared/utils/api-client";
import type { PageGroupDto } from "../types/page-group-dto";
export class PageService {
  static async GetAccessiblePageGroups(
    accessToken?: string
  ): Promise<PageGroupDto[]> {
    return (
      await apiClient.get<PageGroupDto[]>(
        "/users/me/accessible-page-groups",
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }
}

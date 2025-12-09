import type { PaginationDto, PaginationParam } from "~/modules/shared/types";
import type {
  UserDto,
  CreateUserPayload,
  UpdateUserPayload,
  userPaginationParam,
} from "../types";
import { apiClient } from "~/modules/shared/utils/api-client";

export class UserService {
  static async getUserPagination(
    params: userPaginationParam,
    accessToken?: string
  ): Promise<PaginationDto<UserDto>> {
    return (
      await apiClient.get<PaginationDto<UserDto>>(
        "/users",
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getUserDetail(
    id: string,
    accessToken?: string
  ): Promise<UserDto> {
    return (
      await apiClient.get<UserDto>(
        `/users/${id}`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async createUser(payload: CreateUserPayload, accessToken?: string) {
    await apiClient.post<null>("/users", payload, accessToken ?? undefined);
  }

  static async updateUser(
    id: string,
    payload: UpdateUserPayload,
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/users/${id}`,
      payload,
      accessToken ?? undefined
    );
  }

  static async updateUserRoles(
    userId: string,
    roleIds: string[],
    accessToken?: string
  ) {
    await apiClient.put<null>(
      `/users/${userId}/roles`,
      { roleIds },
      accessToken ?? undefined
    );
  }

  static async deleteUser(id: string, accessToken?: string) {
    return apiClient.delete<string>(`/users/${id}`, accessToken ?? undefined);
  }
}

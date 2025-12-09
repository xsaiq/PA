import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { UserService } from "../services/user-service";
import type {
  UserDto,
  CreateUserPayload,
  UpdateUserPayload,
  userPaginationParam,
} from "../types";
import { toast } from "sonner";
import { ApiError } from "~/modules/shared/errors/ApiError";

export const usersKeys = {
  all: ["users"] as const,
  lists: () => [...usersKeys.all, "list"] as const,
  listPage: (params: userPaginationParam) =>
    [...usersKeys.lists(), params] as const,
  details: () => [...usersKeys.all, "detail"] as const,
  detail: (id: string) => [...usersKeys.details(), id] as const,
};

export function useUsersPagination(params: userPaginationParam) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: usersKeys.listPage(params),
    queryFn: () =>
      UserService.getUserPagination(params, accessToken ?? undefined),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useUserDetail(id: string) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: usersKeys.detail(id),
    queryFn: () => UserService.getUserDetail(id, accessToken ?? undefined),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (payload: CreateUserPayload) =>
      UserService.createUser(payload, accessToken ?? undefined),
    onSuccess: () => {
      toast("User created", {
        description: "The user was created successfully.",
      });
      qc.invalidateQueries({ queryKey: usersKeys.lists() });
    },
    onError: (error: ApiError | Error) => {
      let title = "Failed to create user";
      let description = "An error occurred while creating the user.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to create users.";
        } else {
          description = error.message;
        }
      } else if (error instanceof Error) {
        description = error.message;
      }
      toast(title, { description });
    },
  });
}

export function useUpdateUser(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (payload: UpdateUserPayload) =>
      UserService.updateUser(id, payload, accessToken ?? undefined),
    onSuccess: () => {
      toast("User updated", {
        description: "The user was updated successfully.",
      });
      qc.invalidateQueries({ queryKey: usersKeys.detail(id) });
      qc.invalidateQueries({ queryKey: usersKeys.lists() });
    },
    onError: (error: ApiError | Error) => {
      let title = "Failed to update user";
      let description = "An error occurred while updating the user.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to update users.";
        } else {
          description = error.message;
        }
      } else if (error instanceof Error) {
        description = error.message;
      }
      toast(title, { description });
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (id: string) =>
      UserService.deleteUser(id, accessToken ?? undefined),
    onSuccess: (_guid, id) => {
      toast("User deleted", {
        description: "The user was deleted successfully.",
      });
      qc.invalidateQueries({ queryKey: usersKeys.detail(id) });
      qc.invalidateQueries({ queryKey: usersKeys.lists() });
    },
    onError: (error: ApiError | Error) => {
      let title = "Failed to delete user";
      let description = "An error occurred while deleting the user.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to delete users.";
        } else {
          description = error.message;
        }
      } else if (error instanceof Error) {
        description = error.message;
      }
      toast(title, { description });
    },
  });
}

export function useUpdateUserRoles(userId: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (roleIds: string[]) =>
      UserService.updateUserRoles(userId, roleIds, accessToken ?? undefined),
    onSuccess: () => {
      toast("User roles updated", {
        description: "The user roles were updated successfully.",
      });
      qc.invalidateQueries({ queryKey: usersKeys.detail(userId) });
      qc.invalidateQueries({ queryKey: usersKeys.lists() });
    },
    onError: (error: ApiError | Error) => {
      let title = "Failed to update user roles";
      let description = "An error occurred while updating the user roles.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to update user roles.";
        } else {
          description = error.message;
        }
      } else if (error instanceof Error) {
        description = error.message;
      }
      toast(title, { description });
    },
  });
}

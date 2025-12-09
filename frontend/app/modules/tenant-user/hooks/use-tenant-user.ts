import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { TenantUserService } from "../services/tenant-user-service";
import type {
  TenantUserDto,
  CreateTenantUserPayload,
  UpdateTenantUserPayload,
  tenantUserPaginationParam,
} from "../types";
import { toast } from "sonner";
import { ApiError } from "~/modules/shared/errors/ApiError";

export const tenantUsersKeys = {
  all: ["tenant-users"] as const,
  lists: () => [...tenantUsersKeys.all, "list"] as const,
  listPage: (tenantId: string, params: tenantUserPaginationParam) =>
    [...tenantUsersKeys.lists(), tenantId, params] as const,
  details: () => [...tenantUsersKeys.all, "detail"] as const,
  detail: (tenantId: string, id: string) =>
    [...tenantUsersKeys.details(), tenantId, id] as const,
};

export function useUsersPagination(params: tenantUserPaginationParam) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey: tenantUsersKeys.listPage(tenantId as string, params),
    queryFn: () =>
      TenantUserService.getUserPagination(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId,
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useUserDetail(id: string) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey: tenantUsersKeys.detail(tenantId as string, id),
    queryFn: () =>
      TenantUserService.getUserDetail(
        tenantId as string,
        id,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId && !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useMutation({
    mutationFn: (payload: CreateTenantUserPayload) =>
      TenantUserService.createUser(
        tenantId as string,
        payload,
        accessToken ?? undefined
      ),
    onSuccess: () => {
      toast("User created", {
        description: "The user was created successfully.",
      });
      qc.invalidateQueries({ queryKey: tenantUsersKeys.lists() });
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
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useMutation({
    mutationFn: (payload: UpdateTenantUserPayload) =>
      TenantUserService.updateUser(
        tenantId as string,
        id,
        payload,
        accessToken ?? undefined
      ),
    onSuccess: () => {
      toast("User updated", {
        description: "The user was updated successfully.",
      });
      qc.invalidateQueries({
        queryKey: tenantUsersKeys.detail(tenantId as string, id),
      });
      qc.invalidateQueries({ queryKey: tenantUsersKeys.lists() });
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
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useMutation({
    mutationFn: (id: string) =>
      TenantUserService.deleteUser(
        tenantId as string,
        id,
        accessToken ?? undefined
      ),
    onSuccess: (_guid, id) => {
      toast("User deleted", {
        description: "The user was deleted successfully.",
      });
      qc.invalidateQueries({
        queryKey: tenantUsersKeys.detail(tenantId as string, id),
      });
      qc.invalidateQueries({ queryKey: tenantUsersKeys.lists() });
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
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useMutation({
    mutationFn: (roleIds: string[]) =>
      TenantUserService.updateUser(
        tenantId as string,
        userId,
        { roleIds } as any,
        accessToken ?? undefined
      ),
    onSuccess: () => {
      toast("User roles updated", {
        description: "The user roles were updated successfully.",
      });
      qc.invalidateQueries({
        queryKey: tenantUsersKeys.detail(tenantId as string, userId),
      });
      qc.invalidateQueries({ queryKey: tenantUsersKeys.lists() });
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

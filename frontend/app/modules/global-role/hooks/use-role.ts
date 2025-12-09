import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import type { PaginationParam } from "~/modules/shared/types";
import { RoleService } from "../services/role-service";
import type { CreateRolePayload, UpdateRolePayload } from "../types";
import { toast } from "sonner";
import { ApiError } from "~/modules/shared/errors/ApiError";

export const roleKeys = {
  all: ["roles"] as const,
  lists: () => [...roleKeys.all, "list"] as const,
  listPage: (params: PaginationParam) => [...roleKeys.lists(), params] as const,
  details: () => [...roleKeys.all, "detail"] as const,
  detail: (id: string) => [...roleKeys.details(), id] as const,
};

export function useRolesPagination(params: PaginationParam) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: roleKeys.listPage(params),
    queryFn: () =>
      RoleService.getRolesPagination(params, accessToken ?? undefined),
    enabled: !!accessToken,
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useRoleDetail(id?: string) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: id
      ? roleKeys.detail(id)
      : ([...roleKeys.details(), "unknown"] as const),
    queryFn: () =>
      RoleService.getRoleDetail(id as string, accessToken ?? undefined),
    enabled: !!id && !!accessToken,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateRole() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: CreateRolePayload) =>
      RoleService.createRole(payload, accessToken ?? undefined),

    onSuccess: () => {
      toast("Role created", {
        description: "The role was created successfully.",
      });
      qc.invalidateQueries({ queryKey: roleKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to create role";
      let description = "An error occurred while creating the role.";

      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to create roles.";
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

export function useUpdateRole(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: UpdateRolePayload) =>
      RoleService.updateRole(id, payload, accessToken ?? undefined),

    onSuccess: () => {
      toast("Role updated", {
        description: "The role was updated successfully.",
      });
      qc.invalidateQueries({ queryKey: roleKeys.detail(id) });
      qc.invalidateQueries({ queryKey: roleKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to update role";
      let description = "An error occurred while updating the role.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to update roles.";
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

export function useDeleteRole() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (id: string) =>
      RoleService.deleteRole(id, accessToken ?? undefined),

    onSuccess: (_res, id) => {
      toast("Role deleted", {
        description: "The role was deleted successfully.",
      });
      qc.invalidateQueries({ queryKey: roleKeys.detail(id) });
      qc.invalidateQueries({ queryKey: roleKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to delete role";
      let description = "An error occurred while deleting the role.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to delete roles.";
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

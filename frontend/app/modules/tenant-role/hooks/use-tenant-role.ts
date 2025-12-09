import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import type { PaginationParam } from "~/modules/shared/types";
import { TenantRoleService } from "../services/tenant-role-service";
import type { CreateRolePayload, UpdateRolePayload } from "../types";
import { toast } from "sonner";
import { ApiError } from "~/modules/shared/errors/ApiError";

export const tenantRoleKeys = {
  all: (tenantId: string) => ["roles", tenantId] as const,
  lists: (tenantId: string) =>
    [...tenantRoleKeys.all(tenantId), "list"] as const,
  listPage: (tenantId: string, params: PaginationParam) =>
    [...tenantRoleKeys.lists(tenantId), params] as const,
  details: (tenantId: string) =>
    [...tenantRoleKeys.all(tenantId), "detail"] as const,
  detail: (tenantId: string, id: string) =>
    [...tenantRoleKeys.details(tenantId), id] as const,
};

export function useTenantRolesPagination(params: PaginationParam) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery({
    queryKey: tenantId
      ? tenantRoleKeys.listPage(tenantId, params)
      : ["roles", "unknown"],
    queryFn: () =>
      TenantRoleService.getRolesPagination(
        tenantId as string,
        params,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!tenantId && !!accessToken,
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useTenantRoleDetail(id?: string) {
  const { accessToken, isInitialLoading } = useTenantAuth();
  const tenantId = useTenantId();
  return useQuery({
    queryKey:
      id && tenantId
        ? tenantRoleKeys.detail(tenantId, id)
        : (["roles", "unknown-detail"] as const),
    queryFn: () =>
      TenantRoleService.getRoleDetail(
        tenantId as string,
        id as string,
        accessToken ?? undefined
      ),
    enabled: !isInitialLoading && !!id && !!tenantId && !!accessToken,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateTenantRole() {
  const qc = useQueryClient();
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useMutation({
    mutationFn: (payload: CreateRolePayload) =>
      TenantRoleService.createRole(
        tenantId as string,
        payload,
        accessToken ?? undefined
      ),

    onSuccess: () => {
      toast("Role created", {
        description: "The role was created successfully.",
      });
      if (tenantId)
        qc.invalidateQueries({ queryKey: tenantRoleKeys.lists(tenantId) });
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

export function useUpdateTenantRole(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useMutation({
    mutationFn: (payload: UpdateRolePayload) =>
      TenantRoleService.updateRole(
        tenantId as string,
        id,
        payload,
        accessToken ?? undefined
      ),

    onSuccess: () => {
      toast("Role updated", {
        description: "The role was updated successfully.",
      });
      if (tenantId)
        qc.invalidateQueries({ queryKey: tenantRoleKeys.detail(tenantId, id) });
      if (tenantId)
        qc.invalidateQueries({ queryKey: tenantRoleKeys.lists(tenantId) });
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

export function useDeleteTenantRole() {
  const qc = useQueryClient();
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();
  return useMutation({
    mutationFn: (id: string) =>
      TenantRoleService.deleteRole(
        tenantId as string,
        id,
        accessToken ?? undefined
      ),

    onSuccess: (_res, id) => {
      toast("Role deleted", {
        description: "The role was deleted successfully.",
      });
      if (tenantId)
        qc.invalidateQueries({ queryKey: tenantRoleKeys.detail(tenantId, id) });
      if (tenantId)
        qc.invalidateQueries({ queryKey: tenantRoleKeys.lists(tenantId) });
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

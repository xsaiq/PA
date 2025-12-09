import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import type { PaginationParam } from "~/modules/shared/types";
import { TenantService } from "../services/tenant-service";
import type { CreateTenantCommand, UpdateTenantCommand } from "../types";
import { toast } from "sonner";
import { ApiError } from "~/modules/shared/errors/ApiError";

export const tenantKeys = {
  all: ["tenants"] as const,
  lists: () => [...tenantKeys.all, "list"] as const,
  listPage: (params: PaginationParam & { isActive?: boolean }) =>
    [...tenantKeys.lists(), params] as const,
  details: () => [...tenantKeys.all, "detail"] as const,
  detail: (id: string) => [...tenantKeys.details(), id] as const,
};

export function useTenantsPagination(
  params: PaginationParam & { isActive?: boolean }
) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: tenantKeys.listPage(params),
    queryFn: () => TenantService.getTenants(params, accessToken),
    enabled: !!accessToken,
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useTenantDetail(id?: string) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: id
      ? tenantKeys.detail(id)
      : ([...tenantKeys.details(), "unknown"] as const),
    queryFn: () => TenantService.getTenantById(id as string, accessToken),
    enabled: !!id && !!accessToken,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateTenant() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: CreateTenantCommand) =>
      TenantService.createTenant(payload, accessToken),

    onSuccess: () => {
      toast("Tenant created", {
        description: "The tenant was created successfully.",
      });
      qc.invalidateQueries({ queryKey: tenantKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to create tenant";
      let description = "An error occurred while creating the tenant.";

      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to create tenants.";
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

export function useUpdateTenant(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: UpdateTenantCommand) =>
      TenantService.updateTenant(id, payload, accessToken),

    onSuccess: () => {
      toast("Tenant updated", {
        description: "The tenant was updated successfully.",
      });
      qc.invalidateQueries({ queryKey: tenantKeys.detail(id) });
      qc.invalidateQueries({ queryKey: tenantKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to update tenant";
      let description = "An error occurred while updating the tenant.";

      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to update tenants.";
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

export function useDeleteTenant() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (id: string) => TenantService.deleteTenant(id, accessToken),

    onSuccess: (_res, id) => {
      toast("Tenant deleted", {
        description: "The tenant was deleted successfully.",
      });
      qc.invalidateQueries({ queryKey: tenantKeys.detail(id) });
      qc.invalidateQueries({ queryKey: tenantKeys.lists() });
    },

    onError: (error: ApiError | Error) => {
      let title = "Failed to delete tenant";
      let description = "An error occurred while deleting the tenant.";

      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to delete tenants.";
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

export function useAssignTenantAsnBulk() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    // expects { tenantId, asnRegistryIds }
    mutationFn: (payload: { tenantId: string; asnRegistryIds: string[] }) =>
      TenantService.assignAsnRegistriesBulk(
        payload.tenantId,
        payload.asnRegistryIds,
        accessToken
      ),
    onSuccess: () => {
      toast("ASN assignments updated", {
        description: "Tenant ASN numbers have been updated.",
      });
      // invalidate both list and any tenant details (broadly)
      qc.invalidateQueries({ queryKey: tenantKeys.lists() });
      qc.invalidateQueries({ queryKey: tenantKeys.details() });
    },
    onError: (error: ApiError | Error) => {
      let title = "Failed to update ASN assignments";
      let description = "An error occurred while updating tenant ASNs.";
      if (error instanceof ApiError) {
        if (error.httpStatus === 403) {
          title = "Access Forbidden";
          description = "You do not have permission to update tenant ASNs.";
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

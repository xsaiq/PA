import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import type { PaginationParam } from "~/modules/shared/types";
import { ProtocolService } from "../services/protocol-service";
import { toast } from "sonner";

export const protocolKeys = {
  all: () => ["protocols"] as const,
  list: () => [...protocolKeys.all(), "list"] as const,
  detail: (id: string) => [...protocolKeys.all(), "detail", id] as const,
};

export function useProtocolPagination(params: PaginationParam) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: protocolKeys.list(),
    queryFn: () => ProtocolService.getProtocolPagination(accessToken, params),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

function getErrorTitleAndDescription(error: any, action: string) {
  let title = `Failed to ${action} protocol`;
  let description = `An error occurred while ${action} the protocol.`;
  if (error?.httpStatus === 403) {
    title = "Access Forbidden";
    description = `You do not have permission to ${action} protocols.`;
  } else if (error?.message) {
    description = error.message;
  }
  return { title, description };
}

export function useCreateProtocol() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: { name: string }) =>
      ProtocolService.createProtocol(payload, accessToken),

    onSuccess: () => {
      toast("Protocol created", {
        description: "The protocol was created successfully.",
      });
      qc.invalidateQueries({ queryKey: protocolKeys.list() });
    },

    onError: (error: any) => {
      const { title, description } = getErrorTitleAndDescription(
        error,
        "create"
      );
      toast(title, { description });
    },
  });
}

export function useUpdateProtocol(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (payload: { name: string }) =>
      ProtocolService.updateProtocol(id, payload, accessToken),

    onSuccess: () => {
      toast("Protocol updated", {
        description: "The protocol was updated successfully.",
      });
      qc.invalidateQueries({ queryKey: protocolKeys.detail(id) });
      qc.invalidateQueries({ queryKey: protocolKeys.list() });
    },

    onError: (error: any) => {
      const { title, description } = getErrorTitleAndDescription(
        error,
        "update"
      );
      toast(title, { description });
    },
  });
}

export function useDeleteProtocol() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();
  return useMutation({
    mutationFn: (id: string) => ProtocolService.deleteProtocol(id, accessToken),
    onSuccess: (_guid, id) => {
      toast("Protocol deleted", {
        description: "The protocol was deleted successfully.",
      });
      qc.invalidateQueries({ queryKey: protocolKeys.detail(id) });
      qc.invalidateQueries({ queryKey: protocolKeys.list() });
    },
    onError: (error: any) => {
      const { title, description } = getErrorTitleAndDescription(
        error,
        "delete"
      );
      toast(title, { description });
    },
  });
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { AsnRegistryService } from "../services/asn-registry-service";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import { toast } from "sonner";

export const asnRegistryKeys = {
  all: ["asns"] as const,
  list: () => [...asnRegistryKeys.all, "list"] as const,
};

export interface AsnPaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
  [key: string]: any;
}

export function useAsnList(params: AsnPaginationParams = {}) {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: [...asnRegistryKeys.list(), params],
    queryFn: () => AsnRegistryService.getAsnPagination(accessToken, params),
    enabled: !!accessToken,
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateAsn() {
  const { accessToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { asn: number; name: string }) =>
      AsnRegistryService.createAsn(payload, accessToken),
    onSuccess: () => {
      toast("ASN created", { description: "ASN created successfully." });
      qc.invalidateQueries({ queryKey: asnRegistryKeys.list() });
    },
  });
}

export function useUpdateAsn(id: string) {
  const { accessToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { asn: number; name: string }) =>
      AsnRegistryService.updateAsn(id, payload, accessToken),
    onSuccess: () => {
      toast("ASN updated", { description: "ASN updated successfully." });
      qc.invalidateQueries({ queryKey: asnRegistryKeys.list() });
    },
  });
}

export function useDeleteAsn() {
  const { accessToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => AsnRegistryService.deleteAsn(id, accessToken),
    onSuccess: () => {
      toast("ASN deleted", { description: "ASN deleted successfully." });
      qc.invalidateQueries({ queryKey: asnRegistryKeys.list() });
    },
  });
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "~/modules/global-auth/hooks";
import { CountryService } from "../services/country-service";
import { toast } from "sonner";
import type { CountryDto } from "../types/country-dto";
import type { PaginationParam } from "~/modules/shared/types";

export const countryKeys = {
  all: () => ["countries"] as const,
  list: () => [...countryKeys.all(), "list"] as const,
  detail: (id: string) => [...countryKeys.all(), "detail", id] as const,
};

export function useCountriesPagination(params: PaginationParam) {
  const { accessToken } = useAuth();
  return useQuery({
    queryKey: [...countryKeys.list(), params],
    queryFn: () => CountryService.getCountriesPagination(params, accessToken),
    enabled: !!accessToken,
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateCountry() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: CountryDto) =>
      CountryService.createCountry(payload, accessToken ?? undefined),

    onSuccess: () => {
      toast("Country created", {
        description: "The country was created successfully.",
      });
      qc.invalidateQueries({ queryKey: countryKeys.list() });
    },

    onError: (error: any) => {
      toast("Failed to create country", {
        description: error?.message || "An error occurred.",
      });
    },
  });
}

export function useUpdateCountry(id: string) {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (payload: CountryDto) =>
      CountryService.updateCountry(id, payload, accessToken ?? undefined),

    onSuccess: () => {
      toast("Country updated", {
        description: "The country was updated successfully.",
      });
      qc.invalidateQueries({ queryKey: countryKeys.detail(id) });
      qc.invalidateQueries({ queryKey: countryKeys.list() });
    },

    onError: (error: any) => {
      toast("Failed to update country", {
        description: error?.message || "An error occurred.",
      });
    },
  });
}

export function useDeleteCountry() {
  const qc = useQueryClient();
  const { accessToken } = useAuth();

  return useMutation({
    mutationFn: (id: string) =>
      CountryService.deleteCountry(id, accessToken ?? undefined),

    onSuccess: (_guid, id) => {
      toast("Country deleted", {
        description: "The country was deleted successfully.",
      });
      qc.invalidateQueries({ queryKey: countryKeys.detail(id) });
      qc.invalidateQueries({ queryKey: countryKeys.list() });
    },

    onError: (error: any) => {
      toast("Failed to delete country", {
        description: error?.message || "An error occurred.",
      });
    },
  });
}

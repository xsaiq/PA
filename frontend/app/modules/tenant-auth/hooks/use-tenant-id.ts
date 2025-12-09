import { useQuery, useQueryClient } from "@tanstack/react-query";

export const tenantIdKey = ["tenant", "id"] as const;

export function useTenantIdStore() {
  const qc = useQueryClient();

  function setTenantId(id: string | undefined) {
    if (id) qc.setQueryData(tenantIdKey, id);
    else qc.removeQueries({ queryKey: tenantIdKey });
  }

  function getTenantId() {
    return qc.getQueryData<string>(tenantIdKey) ?? undefined;
  }

  return { setTenantId, getTenantId };
}

export function useTenantIdQuery() {
  const qc = useQueryClient();
  return useQuery<string | undefined>({
    queryKey: tenantIdKey,
    queryFn: () => qc.getQueryData<string | undefined>(tenantIdKey),
    staleTime: Infinity,
  });
}

// Convenience: return the current tenantId value (string | undefined).
// Many consumers expect a plain value; keep this helper for compatibility.
export function useTenantId(): string | undefined {
  const q = useTenantIdQuery();
  return q.data;
}

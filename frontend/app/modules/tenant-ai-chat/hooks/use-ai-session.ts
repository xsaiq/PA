import { useQuery } from "@tanstack/react-query";
import type { PaginationParam } from "~/shared/types/pagination-param";
import type { AiChatSession } from "../types";
import { AiChatService } from "../services/ai-chat-service";
import type { PaginationDto } from "~/shared/types/pagination-dto";
import { useTenantId } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { useTenantAuth } from "~/modules/tenant-auth/hooks";

export const aiSessionKeys = {
  all: () => ["ai-session"] as const,
  session: (sessionId: string) => [...aiSessionKeys.all(), sessionId] as const,
  paginated: (params: PaginationParam) =>
    [...aiSessionKeys.all(), "paginated", params] as const,
};

export function useAiSession(sessionId: string, enabled: boolean = true) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<AiChatSession>({
    queryKey: aiSessionKeys.session(sessionId),
    queryFn: () => AiChatService.getSession(sessionId, tenantId!, accessToken),
    enabled: enabled && !!sessionId,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useAiSessionsPaginated(
  params: PaginationParam,
  enabled: boolean = true
) {
  const { accessToken } = useTenantAuth();
  const tenantId = useTenantId();

  return useQuery<PaginationDto<AiChatSession>>({
    queryKey: aiSessionKeys.paginated(params),
    queryFn: () =>
      AiChatService.getSessionsPaginated(tenantId!, params, accessToken),
    enabled,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

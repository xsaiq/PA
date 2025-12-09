import { apiClient } from "~/modules/shared/utils/api-client";
import type { AiSessionData } from "../types/ai-session-response";
import type {
  AiSessionPaginationParams,
  AiSessionPaginationResponse,
} from "../types/ai-session-pagination";
import type { AiSessionMessagesResponse } from "../types/ai-session-messages";

export class AiSessionService {
  static async getSession(sessionId: string, accessToken?: string) {
    return (
      await apiClient.get<AiSessionData>(
        `/ai-agent/sessions/${sessionId}`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionsPaginated(
    params: AiSessionPaginationParams,
    accessToken?: string
  ) {
    return (
      await apiClient.get<AiSessionPaginationResponse>(
        `/ai-agent/sessions`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionMessages(sessionId: string, accessToken?: string) {
    return (
      await apiClient.get<AiSessionMessagesResponse>(
        `/ai-agent/sessions/${sessionId}/messages`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }
}

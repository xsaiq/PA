import { API_BASE_URL, apiClient } from "~/modules/shared/utils/api-client";
import type { AiChatSession } from "../types";
import type { PaginationParam } from "~/shared/types/pagination-param";
import type { PaginationDto } from "~/shared/types/pagination-dto";

export class AiChatService {
  static async getSession(sessionId: string, accessToken?: string) {
    return (
      await apiClient.get<AiChatSession>(
        `/ai-agent/sessions/${sessionId}`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionsPaginated(
    params: PaginationParam,
    accessToken?: string
  ) {
    return (
      await apiClient.get<PaginationDto<AiChatSession>>(
        `/ai-agent/sessions`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionWithMessages(sessionId: string, accessToken?: string) {
    return (
      await apiClient.get<AiChatSession>(
        `/ai-agent/sessions/${sessionId}/messages`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async startNewSession(
    payload: { sessionId: string; firstChatMessage: string },
    accessToken?: string
  ) {
    return await fetch(`${API_BASE_URL}/ai-agent/sessions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify(payload),
    });
  }

  static async sendNewMessage(
    payload: { sessionId: string; message: string },
    accessToken?: string
  ) {
    return await fetch(
      `${API_BASE_URL}/ai-agent/sessions/${payload.sessionId}/continue`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify(payload),
      }
    );
  }
}

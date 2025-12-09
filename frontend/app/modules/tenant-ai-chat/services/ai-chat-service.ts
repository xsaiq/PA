import { apiClient } from "~/modules/shared/utils/api-client";
import type { AiChatSession } from "../types";
import type { PaginationParam } from "~/shared/types/pagination-param";
import type { PaginationDto } from "~/shared/types/pagination-dto";

export class AiChatService {
  static async getSession(
    tenantId: string,
    sessionId: string,
    accessToken?: string
  ) {
    return (
      await apiClient.get<AiChatSession>(
        `/tenants/${tenantId}/ai-agent/sessions/${sessionId}`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionsPaginated(
    tenantId: string,
    params: PaginationParam,
    accessToken?: string
  ) {
    return (
      await apiClient.get<PaginationDto<AiChatSession>>(
        `/tenants/${tenantId}/ai-agent/sessions`,
        params,
        accessToken ?? undefined
      )
    ).data;
  }

  static async getSessionWithMessages(
    sessionId: string,
    tenantId: string,
    accessToken?: string
  ) {
    return (
      await apiClient.get<AiChatSession>(
        `/tenants/${tenantId}/ai-agent/sessions/${sessionId}/messages`,
        undefined,
        accessToken ?? undefined
      )
    ).data;
  }

  static async startNewSession(
    tenantId: string,
    payload: { sessionId: string; firstChatMessage: string },
    accessToken?: string
  ) {
    return await fetch(
      `http://localhost:5266/api/v1/tenants/${tenantId}/ai-agent/sessions`,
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

  static async sendNewMessage(
    tenantId: string,
    payload: { sessionId: string; message: string },
    accessToken?: string
  ) {
    return await fetch(
      `http://localhost:5266/api/v1/tenants/${tenantId}/ai-agent/sessions/${payload.sessionId}/continue`,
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

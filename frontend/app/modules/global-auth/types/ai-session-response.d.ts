export interface AiSessionData {
  id: string;
  sessionTitle: string;
  startedAt: string;
  lastActivityAt: string;
}

export interface AiSessionResponse {
  success: boolean;
  message: string;
  errors: string;
  errorCode: string;
  data: AiSessionData;
}

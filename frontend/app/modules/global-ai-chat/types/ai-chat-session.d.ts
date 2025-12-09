import { AiChatMessage } from "./ai-chat-message";

export interface AiChatSession {
  id: string | null;
  sessionTitle: string | null;
  startedAt: string | null;
  messages: AiChatMessage[] | null | undefined;
}

import { AiChatContent } from "./ai-chat-content";

export interface AiChatMessage {
  order: number;
  role: "user" | "assistant";
  content: AiChatContent;
  createdAt: string | null | undefined;
  responseId: string | null | undefined;
}

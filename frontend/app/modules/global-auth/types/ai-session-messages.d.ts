export interface AiMessageContent {
  $type: "text" | "functionCall" | "functionResult";
  Text?: string;
  CallId?: string;
  Name?: string;
  Arguments?: any;
  Result?: any;
  Annotations?: any;
  AdditionalProperties?: any;
}

export interface AiMessage {
  order: number;
  role: "user" | "assistant" | "tool";
  content: AiMessageContent;
  createdAt: string;
}

export interface AiSessionMessagesResponse {
  id: string;
  sessionTitle: string;
  startedAt: string;
  lastActivityAt: string;
  messages: AiMessage[];
}

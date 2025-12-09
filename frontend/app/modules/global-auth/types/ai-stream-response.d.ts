export interface AiStreamContent {
  $type: string;
  text?: string;
  callId?: string;
  name?: string;
  arguments?: any;
  result?: any;
  annotations?: any;
  additionalProperties?: any;
}

export interface AiStreamResponse {
  authorName?: string | null;
  role: string;
  contents: AiStreamContent[];
  additionalProperties?: any;
  responseId: string;
  messageId?: string | null;
  conversationId?: string | null;
  createdAt: string;
  finishReason?: string | null;
  modelId: string;
}

export type StartAiSessionPayload = {
  sessionId: string;
  firstChatMessage: string;
};

export type ContinueAiSessionPayload = {
  message: string;
};

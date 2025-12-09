import type {
  AiStreamResponse,
  AiStreamContent,
} from "../types/ai-stream-response";
import type { AiMessage } from "../types/ai-session-messages";

// Unified message structure for the UI
export interface ParsedMessage {
  key: string;
  order: number;
  role: "user" | "assistant";
  reasoning?: string;
  response?: string;
  functionCalls: FunctionCall[];
  functionResults: FunctionResult[];
  hasIncompleteThinking: boolean;
  name: string;
  avatar: string;
  createdAt: string;
}

export interface FunctionCall {
  callId: string;
  name: string;
  arguments: any;
}

export interface FunctionResult {
  callId: string;
  result: any;
}

/**
 * Parse backend messages from /ai-agent/sessions/{sessionId}/messages
 * Now handles AiStreamResponse[] format from backend (already converted by loadHistoricalMessages)
 */
export function parseBackendMessages(
  messages: AiStreamResponse[]
): ParsedMessage[] {
  // Collect all function results from tool messages
  const functionResults = new Map<string, any>();
  messages.forEach((msg) => {
    if (msg.role === "tool") {
      (msg.contents ?? [])
        .filter((c: any) => c.$type === "functionResult")
        .forEach((c: any) => {
          if (c.callId) {
            functionResults.set(c.callId, c.result || {});
          }
        });
    }
  });

  const parsedMessages: ParsedMessage[] = [];

  messages
    .filter((msg) => msg.role !== "tool") // Filter out tool messages
    .forEach((msg, msgIndex) => {
      const textContents = (msg.contents ?? []).filter(
        (c: any) => c.$type === "text" && c.text
      );

      const functionCalls = (msg.contents ?? [])
        .filter((c: any) => c.$type === "functionCall")
        .map((c: any) => ({
          callId: c.callId || "",
          name: c.name || "Unknown",
          arguments: c.arguments || {},
        }));

      const isUser = msg.role === "user";

      // Process each text content as a separate message
      textContents.forEach((textContent: any, textIndex: number) => {
        const textValue = textContent.text || "";
        const { reasoning, response, hasIncompleteThinking } = isUser
          ? {
              reasoning: "",
              response: textValue.trim(),
              hasIncompleteThinking: false,
            }
          : parseThinkingAndResponse(textValue);

        parsedMessages.push({
          key: `backend-${msg.responseId}-${msgIndex}-text-${textIndex}`,
          order: parsedMessages.length + 1,
          role: msg.role as "user" | "assistant",
          reasoning,
          response,
          functionCalls: [], // Text messages don't have function calls
          functionResults: [],
          hasIncompleteThinking,
          name: isUser ? "You" : "Assistant",
          avatar: isUser ? "" : "https://github.com/openai.png",
          createdAt: msg.createdAt,
        });
      });

      // Process function calls as separate messages if they exist
      if (functionCalls.length > 0) {
        const messageFunctionResults: FunctionResult[] = functionCalls
          .map((call) => ({
            callId: call.callId,
            result: functionResults.get(call.callId) || null,
          }))
          .filter((result) => result.result !== null);

        parsedMessages.push({
          key: `backend-${msg.responseId}-${msgIndex}-functions`,
          order: parsedMessages.length + 1,
          role: msg.role as "user" | "assistant",
          reasoning: "",
          response: "",
          functionCalls,
          functionResults: messageFunctionResults,
          hasIncompleteThinking: false,
          name: isUser ? "You" : "Assistant",
          avatar: isUser ? "" : "https://github.com/openai.png",
          createdAt: msg.createdAt,
        });
      }
    });

  return parsedMessages;
}

/**
 * Parse streaming messages from real-time AI session
 */
export function parseStreamingMessages(
  messages: AiStreamResponse[]
): ParsedMessage[] {
  // Collect all function results from all messages
  const allFunctionResults: FunctionResult[] = [];
  messages.forEach((msg) => {
    if (msg.role === "tool") {
      const results = (msg.contents ?? [])
        .filter((c: AiStreamContent) => c.$type === "functionResult")
        .map((c: AiStreamContent) => ({
          callId: c.callId || "",
          result: c.result || {},
        }));
      allFunctionResults.push(...results);
    }
  });

  return messages
    .filter((msg) => msg.role !== "tool") // Filter out tool messages
    .map((msg, idx) => {
      const textContents = (msg.contents ?? [])
        .filter((c: AiStreamContent) => c.$type === "text" && c.text)
        .map((c: AiStreamContent) => c.text);

      const functionCalls = (msg.contents ?? [])
        .filter((c: AiStreamContent) => c.$type === "functionCall")
        .map((c: AiStreamContent) => ({
          callId: c.callId || "",
          name: c.name || "Unknown",
          arguments: c.arguments || {},
        }));

      const fullText = textContents.join("\n");
      const isUser = msg.role === "user";

      // Parse thinking and response for assistant messages
      const { reasoning, response, hasIncompleteThinking } = isUser
        ? { reasoning: "", response: fullText, hasIncompleteThinking: false }
        : parseThinkingAndResponse(fullText);

      return {
        key: msg.responseId + idx,
        order: idx + 1,
        role: msg.role as "user" | "assistant",
        reasoning,
        response,
        functionCalls,
        functionResults: allFunctionResults, // Use all function results
        hasIncompleteThinking,
        name: isUser ? "You" : "Assistant",
        avatar: isUser ? "" : "https://github.com/openai.png",
        createdAt: msg.createdAt,
      };
    });
}

/**
 * Parse thinking content and response content from text
 */
function parseThinkingAndResponse(text: string) {
  const completedThinkRegex = /<think>([\s\S]*?)<\/think>/g;
  let reasoning = "";
  let response = text;
  let match;
  let hasIncompleteThinking = false;

  // Extract all completed thinking content (with closing tags)
  while ((match = completedThinkRegex.exec(text)) !== null) {
    reasoning += match[1] + "\n";
  }

  // Remove completed thinking content from response
  response = text.replace(completedThinkRegex, "").trim();

  // Check for incomplete thinking block (has <think> but no </think>)
  const incompleteThinkMatch = response.match(/<think>([\s\S]*)$/);
  if (incompleteThinkMatch) {
    // Move incomplete thinking content to reasoning
    reasoning += incompleteThinkMatch[1];
    // Remove incomplete thinking block from response
    response = response.replace(/<think>[\s\S]*$/, "").trim();
    hasIncompleteThinking = true;
  }

  return {
    reasoning: reasoning.trim(),
    response: response.trim(),
    hasIncompleteThinking,
  };
}

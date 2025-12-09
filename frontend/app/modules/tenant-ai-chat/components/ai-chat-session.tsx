import React, { useState, type FormEventHandler } from "react";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "~/shared/components/ai/message";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "~/shared/components/ai/conversation";
import {
  PromptInput,
  PromptInputButton,
  PromptInputModelSelect,
  PromptInputModelSelectContent,
  PromptInputModelSelectItem,
  PromptInputModelSelectTrigger,
  PromptInputModelSelectValue,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
} from "~/modules/shared/components/ai/prompt-input";
import { MicIcon, PaperclipIcon } from "lucide-react";
import { useAiMessage } from "../hooks/use-ai-message";
import { AIChatSessionSelector } from "./ai-chat-session-selector";
import { useOpenedAiSession } from "../hooks/use-opened-ai-session";
import type {
  AiChatContentText,
  AiChatFunctionCallContent,
  AiChatFunctionResultContent,
  AiChatMessage,
} from "../types";
import { AiTextMessageContent } from "./ai-text-message-content";
import { AiFunctionMessageContent } from "./ai-function-message-content";

const models = [
  { id: "gpt-4o", name: "GPT-4o" },
  { id: "claude-3-5-sonnet-20241022", name: "Claude 3.5 Sonnet" },
  { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro" },
];

interface AiChatSessionProps {
  user?: {
    name?: string;
    avatarUrl?: string;
  };
  className?: string;
}

export function AiChatSession({ user, className }: AiChatSessionProps) {
  const [text, setText] = useState<string>("");
  const [model, setModel] = useState<string>(models[0].id);

  const { sessionId, setSession } = useOpenedAiSession();
  const {
    historyMessages,
    sendMessageMutate,
    sendFirstMessageMutate,
    isStreaming,
  } = useAiMessage();

  const chatBubbles: { role: string; messages: AiChatMessage[] }[] = [];
  console.log("History Messages:", historyMessages);
  console.log("Chat Bubbles:", chatBubbles);

  historyMessages?.messages?.forEach((msg) => {
    const lastChatBubble = chatBubbles.at(-1);
    if (lastChatBubble && lastChatBubble.role === msg.role) {
      lastChatBubble.messages.push(msg);
    } else {
      chatBubbles.push({ role: msg.role, messages: [msg] });
    }
  });

  return (
    <div
      className={`flex flex-col h-full from-primary/5 to-card bg-gradient-to-t ${className}`}
    >
      <div className="px-4 py-3.5 flex items-center justify-center">
        <AIChatSessionSelector
          className="w-full"
          currentSessionId={sessionId}
          onSessionSelect={setSession}
          currentSessionTitle={historyMessages?.sessionTitle ?? "New Session"}
        />
      </div>

      <Conversation className="flex-grow text-sm">
        <ConversationContent>
          {chatBubbles.map((chat) => (
            <Message
              from={chat.role as "assistant" | "user"}
              key={chat.messages[0].order}
            >
              <MessageContent>
                {chat.messages.map((msg) =>
                  msg.content.$type === "text" ? (
                    <AiTextMessageContent
                      key={msg.order}
                      content={msg.content as AiChatContentText}
                    />
                  ) : msg.content.$type === "functionCall" ? (
                    <AiFunctionMessageContent
                      key={msg.order}
                      functionCall={msg.content as AiChatFunctionCallContent}
                      functionResult={
                        (chat.messages.find(
                          (result) =>
                            result.content.$type === "functionResult" &&
                            (result.content as AiChatFunctionResultContent)
                              .callId ===
                              (msg.content as AiChatFunctionCallContent).callId
                        )?.content as AiChatFunctionResultContent) ?? null
                      }
                    />
                  ) : null
                )}
              </MessageContent>
              <MessageAvatar
                name={chat.role === "user" ? user?.name : "AI"}
                src={
                  chat.role === "user"
                    ? "https://github.com/dovazencot.png"
                    : "https://github.com/openai.png"
                }
              />
            </Message>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="p-3 w-full">
        <PromptInput
          onSubmit={(e) => {
            e.preventDefault();
            setText("");
            sessionId
              ? sendMessageMutate({ sessionId, message: text })
              : sendFirstMessageMutate({ firstChatMessage: text });
          }}
        >
          <PromptInputTextarea
            onChange={(e) => setText(e.target.value)}
            value={text}
            placeholder="Type your message..."
          />
          <PromptInputToolbar>
            <PromptInputTools>
              <PromptInputButton>
                <PaperclipIcon size={16} />
              </PromptInputButton>
              <PromptInputButton>
                <MicIcon size={16} />
                <span>Voice</span>
              </PromptInputButton>
              <PromptInputModelSelect onValueChange={setModel} value={model}>
                <PromptInputModelSelectTrigger>
                  <PromptInputModelSelectValue />
                </PromptInputModelSelectTrigger>
                <PromptInputModelSelectContent>
                  {models.map((model) => (
                    <PromptInputModelSelectItem key={model.id} value={model.id}>
                      {model.name}
                    </PromptInputModelSelectItem>
                  ))}
                </PromptInputModelSelectContent>
              </PromptInputModelSelect>
            </PromptInputTools>
            <PromptInputSubmit
              disabled={!text || isStreaming}
              status={isStreaming ? "streaming" : "ready"}
            />
          </PromptInputToolbar>
        </PromptInput>
      </div>
    </div>
  );
}

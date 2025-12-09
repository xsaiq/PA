import React from "react";
import { Button } from "~/shared/components/buttons/button";
import { BotMessageSquare } from "lucide-react";
import { useAiChatSidebarVisibility } from "../hooks/use-ai-chat-sidebar-visibility";

interface AiChatSidebarToggleProps {
  variant?:
    | "outline"
    | "default"
    | "destructive"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export function AiChatSidebarToggle({
  variant = "outline",
  size = "default",
  className,
}: AiChatSidebarToggleProps) {
  const { toggleChat } = useAiChatSidebarVisibility();

  return (
    <Button variant={variant} size={size} onClick={toggleChat}>
      <BotMessageSquare size={16} />
    </Button>
  );
}

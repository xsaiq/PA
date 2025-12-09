import { useQuery, useQueryClient } from "@tanstack/react-query";

const AI_CHAT_VISIBILITY_KEY = ["aiChatVisibility"] as const;

export function useAiChatVisibility() {
  const queryClient = useQueryClient();

  const { data: isOpen = false } = useQuery({
    queryKey: AI_CHAT_VISIBILITY_KEY,
    queryFn: () => false, // Default to closed
    staleTime: Infinity, // Never consider stale
    gcTime: Infinity, // Never garbage collect
    refetchInterval: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const openChat = () => {
    queryClient.setQueryData(AI_CHAT_VISIBILITY_KEY, true);
  };

  const closeChat = () => {
    queryClient.setQueryData(AI_CHAT_VISIBILITY_KEY, false);
  };

  const toggleChat = () => {
    queryClient.setQueryData(AI_CHAT_VISIBILITY_KEY, !isOpen);
  };

  return {
    isOpen,
    openChat,
    closeChat,
    toggleChat,
  };
}

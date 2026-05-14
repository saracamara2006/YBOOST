import { apiRequest } from "@/lib/api";

export type Conversation = {
  id: string;
  participants?: string[];
  participantsInfo?: Record<string, { name?: string; avatar?: string }>;
  lastMessage?: string;
  lastMessageAt?: unknown;
  lastSenderId?: string;
  createdAt?: unknown;
};

export function getConversations() {
  return apiRequest<{ conversations: Conversation[] }>("/messages/conversations").then((data) => data.conversations);
}

export function getOrCreateConversation(otherUserId: string) {
  return apiRequest<Conversation>("/messages/conversations", {
    method: "POST",
    body: JSON.stringify({ otherUserId }),
  });
}

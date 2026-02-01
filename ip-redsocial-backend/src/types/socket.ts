
export interface ServerToClientEvents {
  user_status_changed: (data: { slug: string; isOnline: boolean }) => void;
  typing: (data: { chatId: string; senderSlug: string }) => void;
  stop_typing: (data: { chatId: string }) => void;
  error_message: (data: { error: string }) => void;
}

export interface ClientToServerEvents {
  user_online: (slug: string) => void;
  join_chat: (chatId: string) => void;
  send_message: (data: { chatId: string; content: string; userSlug: string }) => void;
  typing: (data: { chatId: string; senderSlug: string }) => void;
  stop_typing: (data: { chatId: string }) => void;
}


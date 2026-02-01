"use client";
import NavigationHeader from "@/components/nav/header-nav";
import SubGeneralHeader from "@/components/ui/subGeneral-Header";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { getSlug } from "@/utils/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentSlug, setCurrentSlug] = useState(`${getSlug()}`);
  const router = useRouter();

  useEffect(() => {
    setCurrentSlug(`${getSlug()}`);
    api
      .get("/chat")
      .then((res) => {
        setChats(res.data.sortedChats || []);
      })
      .catch((err) => {
        console.error("Erro ao carregar chats:", err);
      });
  }, []);

  const getLastMessage = (messages: Message[]) => {
    if (messages.length === 0) return "Nenhuma mensagem ainda";
    return messages[messages.length - 1].content;
  };

  const getChatDisplayName = (chat: Chat) => {
    if (chat.chatUsers.length === 2) {
      const other = chat.chatUsers.find((u) => u.user.slug !== currentSlug);
      return other?.user.name || chat.name;
    }
    return chat.name;
  };

  const getChatAvatar = (chat: Chat) => {
    if (chat.chatUsers.length === 2) {
      const other = chat.chatUsers.find((u) => u.user.slug !== currentSlug);
      return baseURL + other?.user.avatar || "/default.jpg";
    }
    return "/default.jpg";
  };

  return (
    <div className="flex flex-col space-y-4 max-w-xl mx-auto">
      <div>
        <div className="flex flex-col  justify-between px-6 border-b border-gray-900">
          <NavigationHeader />
        </div>
        <SubGeneralHeader>
          <span className="text-2xl font-medium">Mensagens</span>
        </SubGeneralHeader>
      </div>

      {chats.map((chat) => (
        <Link href={`/chat/${chat.id}`} key={chat.id} passHref>
          <div className="flex items-center gap-2 p-3 border-b border-gray-100/20 hover:bg-gray-100/20  transition cursor-pointer">
            <img
              src={getChatAvatar(chat)}
              alt={`Avatar de ${getChatDisplayName(chat)}`}
              className="w-12 h-12 rounded-full object-cover  border border-white/50"
            />
            <div className="flex-1 min-w-0 max-w-59 overflow-hidden">
              <div className="font-semibold truncate">
                {getChatDisplayName(chat)}
              </div>
              <div className="text-sm min-w-0 max-w-55 text-gray-500 truncate">
                {getLastMessage(chat.messages)}
              </div>
            </div>
          </div>
        </Link>
      ))}

      {chats.length === 0 && (
        <p className="text-center text-gray-500">Nenhum chat disponível.</p>
      )}
    </div>
  );
}

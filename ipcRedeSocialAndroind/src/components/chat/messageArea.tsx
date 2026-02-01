import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { Chat, Message } from "@/types/chat";
import { getSlug } from "@/utils/auth";
import { useFocusEffect } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SugestionsItemSkeleton } from "../ui/sugestionsSkaleton";
import MessageItem from "./messageItem";

export default function MessageArea() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentSlug, setCurrentSlug] = useState<string | null>(null);

  useEffect(() => {
    getSlug().then((slug) => setCurrentSlug(slug));
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      let mounted = true;

      const fetchData = async () => {
        const slug = await getSlug();
        if (!mounted && !slug) return;

        setCurrentSlug(slug);

        try {
          const res = await api.get("/chat");
          setChats(res.data.sortedChats || []);
        } catch (err) {
          console.error("Erro ao carregar chats:", err);
        }
      };

      fetchData();

      return () => {
        mounted = false;
      };
    }, [])
  );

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
      return other?.user.avatar ? baseURL + other.user.avatar : "/default.jpg";
    }
    return "/default.jpg";
  };
  if (chats.length === 0) {
    return (
      <View className="flex-1 flex flex-col gap-3 p-6 pt-0 w-full">
        <Text className="text-center text-gray-500 mt-4">
          Não tem Nenhuma Mensagem
        </Text>
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {chats.map((chat) => (
        <MessageItem
          key={chat.id}
          chat={chat}
          lastMessage={getLastMessage(chat.messages)}
          displayName={getChatDisplayName(chat)}
          avatar={getChatAvatar(chat)}
        />
      ))}
    </View>
  );
}

"use client";

import ChatHeader from "@/components/chat/ChatHeader";
import MessageInput from "@/components/chat/MessageInput";
import MessageList from "@/components/chat/messageList";
import baseURL from "@/services/baseUrl";
import { getSlug, getToken } from "@/utils/auth";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { v4 as uuid } from "uuid";

export default function ChatPage() {
  const params = useParams();
  const chatId = Array.isArray(params.id) ? params.id[0] : params.id;
  const token = getToken();
  const slug = getSlug();

  const [messages, setMessages] = useState<Message[]>([]);
  const [chatPartner, setChatPartner] = useState<any>(null);
  const [connected, setConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const socketRef = useRef<Socket | null>(null);

  function playNotification() {
    const audio = new Audio("/sounds/notification.mp3");
    audio.play().catch((e) => {
      console.warn("Som bloqueado até interação do usuário");
    });
  }

  useEffect(() => {
    if (!chatId || !token) return;
    const socket = io(baseURL, {
      auth: { token },
    });

    socketRef.current = socket;
    socket.emit("join_chat", chatId);

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("new_message", (msg: Message) => {
      if (msg.chatId !== chatId) return;

      setMessages((prev) =>
        prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]
      );

      if (msg.sender.slug !== slug) playNotification();
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    });

    socket.on(
      "typing",
      ({ from }) => from === chatPartner?.slug && setIsTyping(true)
    );
    socket.on(
      "stop_typing",
      ({ from }) => from === chatPartner?.slug && setIsTyping(false)
    );

    return () => {
      socket.disconnect();
    };
  }, [chatId]);

  useEffect(() => {
    if (!chatId) return;

    const fetchMessages = async () => {
      const res = await fetch(baseURL + `/chat/${chatId}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMessages(data);

      const partner = data.find((m: Message) => m.sender.slug !== slug)?.sender;
      if (partner) setChatPartner(partner);

      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    fetchMessages();
  }, [chatId]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !chatId || !slug) return;
    const newMsg = {
      id: uuid(),
      senderId: slug || "",
      chatId: chatId || "",
      sender: {
        slug: slug || "",
        name: chatPartner?.name || "",
        avatar: chatPartner?.avatar || "",
      },
      content: text,
    };

    // Envia via socket
    socketRef.current?.emit("send_message", {
      chatId,
      content: newMsg.content,
      userSlug: slug,
    });

/*     // Salva no banco
    await fetch(`${baseURL}/chat/${chatId}/message`, {
      method: "POST",
      body: JSON.stringify({ content: newMsg.content }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
      }).catch((error) => {
        console.error("Erro ao salvar a mensagem no banco:", error);
      }); */
  };
  // Função para lidar com digitação

  const handleTyping = () => {
    if (!slug || !chatId) return;
    socketRef.current?.emit("typing", { chatId, senderSlug: slug });
    setTimeout(() => {
      socketRef.current?.emit("stop_typing", { chatId });
    }, 2000);
  };
  
  return (
    <div className="w-full h-full flex max-h-screen overflow-hidden flex-col mx-auto bg md:max-w-[768px] md:mx-auto shadow-lg">
      <ChatHeader
        partner={chatPartner}
        connected={connected}
        isTyping={isTyping}
      />
      <MessageList
        messages={messages}
        scrollRef={scrollRef}
        currentUser={slug}
      />
      <MessageInput onSend={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
}

import GeneralHeader from "@/components/ui/GeneralHeader";
import Loading from "@/components/ui/loading";
import MaxmizeAvatar from "@/components/ui/maxmizeAvatar";
import imagePath from "@/constant/imagePath";
import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Message } from "@/types/chat";
import { getSlug, getToken } from "@/utils/auth";
import { formatRelativeTime } from "@/utils/format-ralative";
import { FontAwesome } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { MotiView } from "moti";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import io from "socket.io-client";

type Socket = ReturnType<typeof io>;
const { width, height } = Dimensions.get("window");

export default function MessageScreen() {
  const { id: chatId } = useLocalSearchParams<{ id: string }>();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSendeing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [mySlug, setMySlug] = useState<string | null>(null);
  const [chatPartner, setChatPartner] = useState<any>(null);
  const [showMaxAvatar, setshowMaxAvatar] = useState(false);

  const socketRef = useRef<Socket | null>(null);
  const flatListRef = useRef<FlatList>(null);

  // 🚀 Obtém token e slug apenas uma vez
  useEffect(() => {
    const loadSlug = async () => {
      try {
        const slug = await getSlug();
        setMySlug(slug);
      } catch (err) {
        console.log("Erro ao obter slug:", err);
      }
    };
    loadSlug();
  }, []);

  // 🔁 Buscar mensagens quando chatId ou mySlug mudar
  useEffect(() => {
    if (!chatId || !mySlug) return;

    const fetchMessages = async () => {
      try {
        const res = await api.get(`/chat/${chatId}/messages`);
        const data = res.data;

        setMessages(data);
   
        
        const partner = data.find(
          (m: Message) => m.sender.slug !== mySlug
        )?.sender;
        if (partner) setChatPartner(partner);
      } catch (error) {
        console.log("Erro ao buscar mensagens:", error);
      }
    };

    fetchMessages();
  }, [chatId, mySlug]);

  // 🔌 Conexão do socket
  useEffect(() => {
    if (!chatId || !mySlug) return;
    const token = getToken();

    const socket = io(baseURL, {
      auth: { token },
      transports: ["websocket"],
    });

    socketRef.current = socket;
    socket.emit("join_chat", chatId);

    socket.on("connect", () => console.log("✅ Conectado ao socket"));
    socket.on("disconnect", () =>
      console.log("❌ Desconectado do socket", Keyboard.isVisible())
    );

    socket.on("new_message", (msg: Message) => {
      if (msg.chatId !== chatId) return;

      setMessages((prev) => {
        const alreadyExists = prev.some(
          (m) =>
            m.id === msg.id ||
            (m.content === msg.content &&
              m.senderId === msg.senderId &&
              Math.abs(
                new Date(m.createdAt).getTime() -
                  new Date(msg.createdAt).getTime()
              ) < 1000)
        );
        if (alreadyExists) return prev;

        return [...prev, { ...msg, fromMe: msg.sender.slug === mySlug }];
      });
    });

    socket.on("typing", () => setIsTyping(true));
    socket.on("stop_typing", () => setIsTyping(false));

    return () => {
      socket.disconnect();
    };
  }, [chatId, mySlug]);

  // 💬 Enviar mensagem
  const sendMessage = useCallback(() => {
    if (!message.trim() || !chatId || !mySlug) return;
    setSendeing(true);
    const newMsg = {
      chatId,
      content: message.trim(),
      userSlug: mySlug,
    };

    socketRef.current?.emit("send_message", newMsg);
    setMessage("");
    setSendeing(false);
  }, [message, chatId, mySlug]);

  // 🔄 Scroll automático quando novas mensagens chegam
  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  // ✍️ Emitir typing
  const handleTyping = useCallback(() => {
    if (!mySlug || !chatId) return;
    socketRef.current?.emit("typing", { chatId, senderSlug: mySlug });
    setTimeout(() => {
      socketRef.current?.emit("stop_typing", { chatId });
    }, 2000);
  }, [chatId, mySlug]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, height: height, padding: 0 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : -48}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView
          edges={["top", "left", "right", "bottom"]}
          style={{ flex: 1, width, height }}
        >
          <ImageBackground
            source={imagePath.bgChat}
            style={{ flex: 1, height, width }}
            blurRadius={2}
          >
            <GeneralHeader>
              <View className="flex-row items-center gap-3">
                {chatPartner?.avatar === null &&
                chatPartner?.avatar.trim() === "/default.jpg" ? (
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: colors.red[900],
                    }}
                  ></View>
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      setshowMaxAvatar(true);
                    }}
                  >
                    <Image
                      source={{
                        uri: chatPartner?.avatar
                          ? baseURL + chatPartner.avatar
                          : undefined,
                      }}
                      style={{ width: 40, height: 40, borderRadius: 20 }}
                    />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  onPress={() =>
                    router.push(`/(ui)/profile/${chatPartner?.slug}/profile`)
                  }
                  activeOpacity={0.7}
                  className="flex-col justify-center"
                >
                  <Text
                    numberOfLines={1}
                    className="text-xl font-semibold text-gray-900"
                  >
                    {chatPartner?.name || ""}
                  </Text>
                  {isTyping && (
                    <Text style={{ color: colors.blue[700], fontSize: 10 }}>
                      Digitando...
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </GeneralHeader>

            <FlatList
              ref={flatListRef}
              data={messages}              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <MotiView
                  from={{ opacity: 0, translateY: 20, scale: 0.9 }}
                  animate={{ opacity: 1, translateY: 0, scale: 1 }}
                  transition={{ type: "timing", duration: 250 }}
                  style={{
                    alignSelf:
                      item.sender?.slug === mySlug ? "flex-end" : "flex-start",
                    backgroundColor:
                      item.sender?.slug === mySlug ? "#1d9bf0" : "#282828",
                    borderRadius: 19,
                    borderBottomRightRadius:
                      item.sender?.slug === mySlug ? 0 : 19,
                    borderBottomLeftRadius:
                      item.sender?.slug === mySlug ? 19 : 0,
                    marginVertical: 5,
                    padding: 10,
                    maxWidth: "70%",
                  }}
                >
                  <Text className="text-gray-100 text-xl font-semibold">
                    {item.content}
                  </Text>
                  <Text
                    className="text-gray-300 text-xs font-medium"
                    style={{
                      alignSelf:
                        item.sender?.slug === mySlug
                          ? "flex-end"
                          : "flex-start",
                    }}
                  >
                    {formatRelativeTime(item.createdAt)}
                  </Text>
                </MotiView>
              )}
              onContentSizeChange={() =>
                flatListRef.current?.scrollToEnd({ animated: true })
              }
              contentContainerStyle={{
                paddingVertical: 50,
                paddingHorizontal: 10,
              }}
            />

            <View
              style={{
                flexDirection: "row",
                padding: 10,
                alignItems: message.length < 10 ? "center" : "flex-end",
              }}
            >
              <View
                style={{
                  flex: 1,
                  backgroundColor: "#444",
                  borderRadius: 25,
                  paddingHorizontal: 5,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity activeOpacity={0.7} style={{ marginLeft: 5 }}>
                  <FontAwesome name="image" size={20} color="#ccc" />
                </TouchableOpacity>
                <TextInput
                  value={message}
                  onChangeText={(text) => {
                    setMessage(text);
                    handleTyping();
                  }}
                  autoCorrect
                  multiline
                  placeholder="Escreve uma mensagem..."
                  placeholderTextColor={colors.gray[200]}
                  style={{ flex: 1, color: "white", fontSize: 18 }}
                />
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                className="p-1 bg-blue-400 rounded-full flex size-11 items-center justify-center"
                onPress={sendMessage}
                style={{ marginLeft: 5 }}
              >
                {sending ? (
                  <Loading />
                ) : (
                  <FontAwesome name="send" size={25} color="#111" />
                )}
              </TouchableOpacity>
            </View>
          </ImageBackground>
          {showMaxAvatar && (
            <MaxmizeAvatar
              showModal={showMaxAvatar}
              setshowModal={() => setshowMaxAvatar(!showMaxAvatar)}
              image={chatPartner?.avatar}
            />
          )}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

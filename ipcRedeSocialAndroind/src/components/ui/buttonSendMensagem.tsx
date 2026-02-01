import { useState } from "react";

import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import Loading from "./loading";

// ou use um URL direto se preferir

type Props = {
  slug: string;
};

export const SendMessageButton = ({ slug }: Props) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    try {
      setLoading(true);

      const res = await api.post(`/chat/user/${slug}`);

      const chatData = res.data;

      if (!chatData || !chatData.id) {
        throw new Error("Resposta da API inválida ou incompleta.");
      }

      router.push(`/messages/${chatData.id}`);
    } catch (err) {
      console.error("Erro ao iniciar chat:", err);
      router.push(`/message`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={loading ? true : false}
      onPress={handleSendMessage}
      style={{
        flexDirection: "row",
        backgroundColor: "#444",
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        flex: 1,
      }}
    >
      {loading && <Loading />}
      {!loading && (
        <>
          <Feather
            name="message-square"
            size={20}
            color={colors.text.primary}
          />
          <Text style={{ color: "white", fontSize: 18 }}>Mensagem</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

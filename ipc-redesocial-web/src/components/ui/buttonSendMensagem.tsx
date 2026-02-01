"use client";
import api from "@/services/api";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useState } from "react";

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

      router.push(`/chat/${chatData.id}`);
    } catch (err) {
      console.error("Erro ao iniciar chat:", err);
      alert("Não foi possível iniciar o chat.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <button
      onClick={handleSendMessage}
      disabled={loading}
      aria-label="Enviar mensagem"
      className={`px-4 py-2 w-full rounded-full text-white transition duration-200 ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-gray-900 hover:bg-blue-700"
        }`}
    >
      {loading ? "Abrindo..." : <FontAwesomeIcon icon={faMessage} className="size-6 text-2xl" />}
    </button>

  );
};

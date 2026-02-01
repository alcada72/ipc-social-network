"use client";
import { useRef, useState } from "react";
import { faCamera, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { getToken } from "@/utils/auth";
import api from "@/services/api";
import { useRouter } from "next/navigation";
import { AwaitingModal } from "../ui/awaitingModal";
import baseURL from "@/services/baseUrl";

type Props = {
  user: {
    cover: string;
  };
};

export const UpdateCover = ({ user }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleClickCamera = () => {
    fileInputRef.current?.click(); // abre o seletor de arquivos
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!confirm("Deseja alterar a sua cover?")) return;

    const formData = new FormData();
    formData.append("cover", file);

    try {
      setLoading(true);
      // ou use contexto/auth

      await api.put(`/user/cover`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Cover alterada com sucesso!");
      router.refresh();
    } catch (error) {
      console.error("Erro ao atualizar cover:", error);
      alert("Erro ao alterar a imagem de capa.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex justify-center  items-center  gap-4 bg-gray-500  h-30 bg-no-repeat  bg-cover  bg-center"
      style={{ backgroundImage: "url(" + baseURL + user.cover + ")" }}
    >
      {/* Ícone da câmera */}
      <div
        className="cursor-pointer bg-black/80 flex justify-center items-center size-12 rounded-full"
        onClick={handleClickCamera}
        title="Alterar capa"
      >
        <FontAwesomeIcon icon={faCamera} className="size-6 text-white" />
      </div>

      {/* Ícone de fechar (não faz nada por enquanto) */}
      <div
        className="cursor-pointer bg-black/80 flex justify-center items-center size-12 rounded-full"
        title="Cancelar"
      >
        <FontAwesomeIcon icon={faXmark} className="size-6 text-white" />
      </div>

      {/* Input escondido */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {loading && (
        <AwaitingModal message="Atualizando cover, por favor aguarde..." />
      )}
    </div>
  );
};

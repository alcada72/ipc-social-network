"use client";
import api from "@/services/api";
import { getToken } from "@/utils/auth";
import { faCamera, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AwaitingModal } from "../ui/awaitingModal";
import baseURL from "@/services/baseUrl";

type Props = {
  user: {
    avatar: string;
    name: string;
  };
};
export const UpdateAvatar = ({ user }: Props) => {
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
    console.log("Arquivo selecionado:", file);

    if (!confirm("Deseja alterar a seu avatr?")) return;

    const formData = new FormData();
    formData.append("avatar", file);
    console.log("FormData:", [...formData.entries()]);
    try {
      setLoading(true);
      // ou use contexto/auth

      await api.put(`/user/avatar`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Avatar alterado com sucesso!");
      router.refresh();
    } catch (error) {
      console.error("Erro ao atualizar avatar:", error);
      alert("Erro ao alterar a imagem de Perfil.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="-mt-18 px-6">
      <img
        src={baseURL + user.avatar || "/default.jpg"}
        alt={user.name}
        className="size-30 rounded-full  border-2 border-black object-cover"
      />
      <div className="-mt-30  size-30 flex justify-center items-center ">
        <div
          className="cursor-pointer bg-black/80  flex items-center justify-center  size-12 rounded-full"
          onClick={handleClickCamera}
          title="Alterar Avatar"
        >
          <FontAwesomeIcon icon={faCamera} className="size-6" />
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {loading && (
        <AwaitingModal message="Atualizando Avatar, por favor aguarde..." />
      )}
    </div>
  );
};

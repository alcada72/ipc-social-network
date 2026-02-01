"use client";
import api from "@/services/api";
import { useState } from "react";
import { AwaitingModal } from "../ui/awaitingModal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { TextArea } from "../ui/textarea";

type Props = {
  user: {
    name: string;
    bio: string;
    link: string;
  };
};

export const FormEditProfile = ({ user }: Props) => {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [link, setLink] = useState(user.link);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const res = await api.put("/user", { name, bio, link });
      if (res.status !== 200) throw new Error("Erro ao atualizar perfil");
    } catch {
      console.log("Erro ao atualizar perfil");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="p-6 flex flex-col gap-4">
      <label>
        <p className="text-lg text-gray-500 mb-2">Nome</p>
        <Input
          placeholder="Digite seu nome..."
          value={name}
          onChange={(texto) => setName(texto)}
        />
      </label>
      <label>
        <p className="text-lg text-gray-500 mb-2">Bio</p>
        <TextArea
          placholder="Digite sua bio"
          rows={4}
          value={bio}
          onChange={(texto) => setBio(texto)}
        />
      </label>
      <label>
        <p className="text-lg text-gray-500 mb-2">Link</p>
        <Input
          placeholder="Digite seu link..."
          value={link}
          onChange={(texto) => setLink(texto)}
        />
      </label>
      <Button label="Salvar Alterações" size={1} onClick={handleSubmit} />
      {isLoading && (
        <AwaitingModal
          message={`${
            isLoading
              ? "Atualizando perfil.."
              : "Perfil atualizado com sucesso!"
          }`}
        />
      )}
    </section>
  );
};

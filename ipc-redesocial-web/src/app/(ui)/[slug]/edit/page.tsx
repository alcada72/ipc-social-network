"use client";
import { FormEditProfile } from "@/components/profile/form-editprofile";
import { UpdateAvatar } from "@/components/profile/update-avatar";
import { UpdateCover } from "@/components/profile/update-cover";
import { AwaitingModal } from "@/components/ui/awaitingModal";
import { GeneralHeader } from "@/components/ui/general-header";
import api from "@/services/api";
import { getToken } from "@/utils/auth";
import { faCamera, faLink, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation"; // Corrigido aqui
import { useState, useEffect, use } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function page({ params }: Props) {
  const router = useRouter();
  const [infoUser, setInfoUser] = useState<any>(null);

  const { slug } = use(params);
  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await api.get(`/user/${slug}`, {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        });
        setInfoUser(response.data.user);
      } catch (error) {
        console.log("Erro ao buscar usuário:", error);
        router.replace("/");
      }
    };

    if (getToken()) loadUser();
  }, [slug, router]);

  if (!infoUser)
    return <div className="text-center mt-10">Carregando perfil...</div>;
  return (
    <div>
      <GeneralHeader>
        <div className="font-bold text-lg">Editar Perfil</div>
      </GeneralHeader>
      <section className="border-b-2 border-gray-900">
        <UpdateCover user={infoUser} />
        <UpdateAvatar user={infoUser} />
        <FormEditProfile user={infoUser} />
      </section>
    </div>
  );
}

"use client";
import api from "@/service/api";
import { User } from "@/types/user";
import { getSlug } from "@/utils/auth";
import { useEffect, useState } from "react";


export const useCurrentUser = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const slug = await getSlug();

        if (!slug) return;

        const response = await api.get(`/user/${slug}`);
        setUser(response.data.user);
      } catch (err) {
        console.error("Erro ao buscar usuário logado", err);
      }
    }

    fetchUser();
  }, []);

  return user;
};

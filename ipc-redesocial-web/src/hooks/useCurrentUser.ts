"use client";
import { useEffect, useState } from "react";
import api from "@/services/api";
import { getToken, getSlug } from "@/utils/auth";
import baseURL from "@/services/baseUrl";

export const useCurrentUser = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = getToken();
    const slug = getSlug();

    async function fetchUser() {
      try {
        const response = await fetch(baseURL +
          `/user/${slug}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            method: "GET",
            cache: "force-cache",
            next: { revalidate: 3600 },
          }
        );
        const data = await response.json();
        setUser(data.user);
      } catch (err) {
        console.error("Erro ao buscar usuário logado", err);
      }
    }

    if (token && slug) fetchUser();
  }, []);

  return user;
};

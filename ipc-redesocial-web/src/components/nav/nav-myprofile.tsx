"use client";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { getSlug, getToken } from "@/utils/auth";
import Link from "next/link";
import { useEffect, useState } from "react";

export const NavMyProfile = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = getToken();
    const slug = getSlug();

    async function loadUser() {
      try {
        const response = await api.get(`/user/${slug}`, {});
        setUser(response.data.user);
      } catch (error) {
        console.log("Erro ao buscar usuário:", error);
      }
    }

    if (token && slug) {
      loadUser();
    }
  }, []);

  if (!user) {
    return null; // ou um loading spinner se quiser
  }

  return (
    <div className="flex items-center">
      <div className="size-12 mr-2 border rounded-full overflow-hidden">
        <Link href="/profile">
          <img
            src={baseURL + user.avatar}
            alt={user.name}
            className="size-full object-cover  "
          />
        </Link>
      </div>
      <div className="flex-1 overflow-hidden">
        <Link className="block truncate" href="/profile">
          {user.name}
        </Link>
        <div className="truncate text-sm text-gray-400">@{user.slug}</div>
      </div>
    </div>
  );
};

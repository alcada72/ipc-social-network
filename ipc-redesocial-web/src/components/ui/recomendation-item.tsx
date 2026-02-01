"use client";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { getToken } from "@/utils/auth";
import Link from "next/link";
import { useState } from "react";
import { Button } from "./button";

type Props = {
  users: {
    name: string;
    avatar: string;
    slug: string;
  };
};

export const RecomendatioItem = ({ users }: Props) => {
  const [following, setFollowing] = useState(false);
  const token = getToken();
  const handleFellowButton = async () => {
    try {
      const res = await api.post(`/user/${users.slug}/follow`, {});

      if (!res.data) {
        const text = await res.data;
        throw new Error(`Erro ${res.status}: ${text}`);
      }
      const data = res.data
      setFollowing(data.following);
    } catch (err) {
      console.error("Erro ao seguir:", err);
    }
  };
  return (
    <div className="flex items-center">
      <div className="size-10 mr-2 rounded-full overflow-hidden">
        <Link href={`/${users.slug}`}>
          <img src={baseURL+users.avatar} alt={users.name} className="size-full" />
        </Link>
      </div>
      <div className="flex-1 overflow-hidden ">
        <Link href={`/${users.slug}`} className="block truncate">
          {users.name}
        </Link>
        <div className="trucate text-sm text-gray-400">@{users.slug}</div>
      </div>
      <div className="pl-2 w-20">
        {!following && (
          <Button onClick={handleFellowButton} label={"Seguir"} size={3} />
        )}
      </div>
    </div>
  );
};

export const RecomendatioItemSkeleton = () => {
  return (
    <div className="animate-pulse items-center  flex">
      <div className="size-10 mr-2 rounded-full bg-gray-600"></div>
      <div className="flex-1 overflow-hidden  flex flex-col gap-1">
        <div className="bg-gray-600 w-3/4 h-4"></div>
        <div className="bg-gray-600 w-1/4 h-4"></div>
      </div>
    </div>
  );
};

"use client";

import api from "@/services/api";
import { followers } from "@/types/user";
import { getSlug, getToken } from "@/utils/auth";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

type Props = {
  slug: string;
  followers: followers[];
};

export function FollowButton({ slug, followers }: Props) {
  const currentUser = getSlug();
  const [following, setFollowing] = useState(
    () =>
      followers?.some((follower) => follower.user1Slug === currentUser) ?? false
  );
  const [loading, setLoading] = useState(false);
  const token = getToken();

  useEffect(() => {
    setFollowing(
      followers?.some((follower) => follower.user1Slug === currentUser) ?? false
    );
  }, [followers, currentUser]);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/user/${slug}/follow`);
      setFollowing(res.data.following);
    } catch (err) {
      console.error("Erro ao seguir:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`px-4 py-2 ${following ? "bg-gray-100/20  " : "bg-blue-600"} text-white w-[100%] rounded-full disabled:opacity-50`}
    >
      {loading ? "Carregando..." : following ? <FontAwesomeIcon icon={faCheck} className="size-6  text-emerald-600  font-bold text-2xl" /> : "Seguir"}
    </button>

  );
}

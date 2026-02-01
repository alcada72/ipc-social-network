"use client";

import api from "@/services/api";
import { TweetProfile, TweetResponse } from "@/types/tweet";
import { getSlug, getToken } from "@/utils/auth";
import { formatRelativeTime } from "@/utils/format-ralative";
import { faComment, faHeart } from "@fortawesome/free-regular-svg-icons";
import {
  faRetweet,
  faHeart as faHeartFilled,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ImageViewer } from "@/components/ui/ImageViewer";
import baseURL from "@/services/baseUrl";

type Props = {
  tweet: TweetProfile;
  counterComent?: number;
  hideComent?: boolean;
};

export const TweetItem = ({ tweet, hideComent, counterComent }: Props) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(tweet.likes.length);
  const [isExpanded, setIsExpanded] = useState(false);
  const showSeeMore = tweet.body && tweet.body.length > 120;
  const [user, setUser] = useState<{
    slug: string;
    name: string;
    avatar: string;
  } | null>(null);

  useEffect(() => {
    const slug = getSlug();
    if (slug) {
      setLiked(tweet.likes.some((like) => like.userSlug === slug));
      setLikesCount(tweet.likes.length);
      //setLiked(tweet.likes.includes(slug));
    }
  }, [tweet.likes]);

  const handleLikedButton = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const res = await api.post(
        `/tweet/${tweet.id}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status === 200) {
        setLiked(!liked);
        setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
      }
    } catch (err) {
      console.error("Erro ao curtir/descurtir:", err);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getToken(); // ou cookies do client
        const response = await api.get(`/user/${tweet.userSlug}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.user);
      } catch (error) {
        console.error("Erro ao buscar usuário:", error);
      }
    };

    fetchUser();
  }, [tweet.userSlug]);

  if (!user) return null; // ou loading spinner

  return (
    <div className="flex gap-2 p-6 border-b-2 border-gray-700">
      <div className="flex flex-col items-center gap-3 justify-between">
        <Link href={`/${user.slug}`}>
          <img
            src={user.avatar ? baseURL + user.avatar : "/default.jpg"}
            alt={user.name}
            crossOrigin="anonymous"
            className="size-12 rounded-full object-cover border"
          />
        </Link>
        <div className="h-full border rounded-full"></div>
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="font-bold text-lg">
            <Link href={`/${user.slug}`}>{user.name}</Link>
          </div>
          <div className="text-xs text-gray-500">
            @{user.slug} - {formatRelativeTime(tweet.createdAT)}
          </div>
        </div>
        <div
          className={`py-4 text-lg max-w-full break-words text-wrap  whitespace-normal ${
            !isExpanded && showSeeMore ? "line-clamp-2" : ""
          }`}
        >
          {tweet.body}
        </div>
        {showSeeMore && (
          <div
            className="text-[12px] hover:text-blue-800 font-normal text-center"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Ver menos" : "Ver mais"}
          </div>
        )}

        {tweet.image && (
          <div className="w-full  max-h-86 overflow-hidden  rounded-2xl">
            <ImageViewer
              src={baseURL + tweet.image}
              className="w-full rounded-2xl object-cover"
              description={tweet.body}
              user={user}
            />
          </div>
        )}
        <div className="flex justify-between items-center w-full mt-6 text-gray-500">
          {!hideComent && (
            <div className="flex-1">
              <Link href={`/tweet/${tweet.id}`}>
                <div className="inline-flex items-center gap-1 cursor-pointer">
                  <FontAwesomeIcon icon={faComment} className="size-6" />
                  <div className="text-lg">{counterComent}</div>
                </div>
              </Link>
            </div>
          )}
          <div className="flex-1">
            <div className="inline-flex items-center gap-1 cursor-pointer">
              <FontAwesomeIcon icon={faRetweet} className="size-6" />
              <div className="text-lg"></div>
            </div>
          </div>
          <div className="flex-1">
            <div
              onClick={handleLikedButton}
              className={`inline-flex items-center gap-1 cursor-pointer ${
                liked && "text-red-400"
              }`}
            >
              <FontAwesomeIcon
                icon={liked ? faHeartFilled : faHeart}
                className="size-6"
              />
              <div className="text-lg">{likesCount}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

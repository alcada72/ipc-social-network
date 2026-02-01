"use client";

import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { Tweet } from "@/types/tweet";
import { getSlug, getToken } from "@/utils/auth";
import { formatRelativeTime } from "@/utils/format-ralative";
import { faComment, faHeart } from "@fortawesome/free-regular-svg-icons";
import {
  faHeart as faHeartFilled,
  faRetweet,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useEffect, useState } from "react";
import FormateArquivoType from "../ui/formateArquivoType";

type Props = {
  tweet: Tweet;
  counterComent?: number;
  hideComent?: boolean;
};

export const HomeTweetItem = ({ tweet, hideComent, counterComent }: Props) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(tweet.likes.length);
  const [isExpanded, setIsExpanded] = useState(false);
  const showSeeMore = tweet.body && tweet.body.length > 120;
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
      const res = await api.post(`/tweet/${tweet.id}/like`, {});

      if (res.status === 200) {
        setLiked(!liked);
        setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
      }
    } catch (err) {
      console.error("Erro ao curtir/descurtir:", err);
    }
  };

  return (
    <div className="flex gap-2 px-6 py-2 border-b border-gray-700 max-w-full overflow-hidden">
      <div className="flex flex-col items-center gap-3 justify-between">
        <Link href={`/${tweet.user.slug}`}>
          <img
            src={
              tweet.user.avatar && tweet.user.avatar
                ? baseURL + tweet.user.avatar
                : "/default.jpg"
            }
            alt={tweet.user.name}
            className="size-12 rounded-full object-cover border"
          />
        </Link>
        <div className="m-0 h-full vbg border rounded-full"></div>
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="font-bold text-lg">
            <Link href={`/${tweet.user.slug}`}>{tweet.user.name}</Link>
          </div>
          <div className="text-xs text-gray-500 ">
            @{tweet.user.slug} - {formatRelativeTime(tweet.createdAT)}
          </div>
        </div>

        <div
          className={`py-4 text-lg text-justify max-w-full break-words whitespace-normal ${
            !isExpanded && showSeeMore ? "line-clamp-3 truncate" : ""
          }`}
        >
          {tweet.body}
        </div>
        {showSeeMore && (
          <div className="text-[12px] hover:text-blue-800 font-normal text-center" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Ver menos" : "Ver mais"}
          </div>
        )}

        {tweet.image && (
          <div className="w-full  max-h-86 overflow-hidden  rounded-2xl">
            <FormateArquivoType tweet={tweet} />
          </div>
        )}
        <div className="flex justify-between items-center w-full mt-6 iconcolor">
          {!hideComent && (
            <div className="flex-1">
              <Link href={`/tweet/${tweet.id}`}>
                <div className="inline-flex items-center gap-1 cursor-pointer">
                  <FontAwesomeIcon
                    icon={faComment}
                    className="size-6 iconcolor"
                  />
                  <div className="text-lg">{counterComent}</div>
                </div>
              </Link>
            </div>
          )}
          <div className="flex-1 hidden">
            <div className="inline-flex items-center gap-1 cursor-pointer">
              <FontAwesomeIcon icon={faRetweet} className="size-6 iconcolor" />
              <div className="text-lg">3</div>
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

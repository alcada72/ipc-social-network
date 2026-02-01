import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { getSlug, getToken } from "@/utils/auth";
import { formatRelativeTime } from "@/utils/format-ralative";
import { FontAwesome } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import MediaViewer from "../ui/MindiaView";

type Props = {
  tweet: Tweet;
  hideComent?: boolean;
  NoRediretOfComents?: boolean;
  counterComent?: number;
};

export default function HomeTweetItem({
  tweet,
  hideComent,
  NoRediretOfComents,
  counterComent,
}: Props) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(tweet.likes.length);
  const [isExpanded, setIsExpanded] = useState(false);
  const showSeeMore = tweet.body && tweet.body.length > 120;
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const slug = await getSlug();
      if (slug) {
        setLiked(tweet.likes.some((like) => like.userSlug === slug));
        setLikesCount(tweet.likes.length);
      }
    })();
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
    <View className="flex-row gap-3 px-4 py-3 border-[0.5px] border-gray-400">
      {/* Avatar */}
      <View className="flex flex-col items-center justify-center gap-3">
        <TouchableOpacity
          className="size-14 "
          onPress={() =>
            router.push(`/(ui)/profile/${tweet.user.slug}/profile`)
          }
        >
          <Image
            source={{
              uri: tweet.user.avatar && `${baseURL}${tweet.user.avatar}`,
            }}
            className="size-full rounded-full border"
          />
        </TouchableOpacity>
        <View className="bg-gray-600 w-[1px] rounded-full flex-1"></View>
      </View>
      {/* Conteúdo */}
      <View className="flex-1 gap-2">
        {/* Nome e tempo */}
        <View className="flex-col flex-wrap items-start justify-center gap-1">
          <Link href={`/(ui)/profile/${tweet.user.slug}/profile`}>
            <Text
              numberOfLines={1}
              className="font-semibold text-xl text-gray-950"
            >
              {tweet.user.name}
            </Text>
          </Link>
          <Text className="text-gray-500 text-sm gap-2">
            @{tweet.user.slug} ·
            {tweet.createdAT ? formatRelativeTime(tweet.createdAT) : "agora"}
          </Text>
        </View>

        {/* Corpo */}
        <Text
          onPress={() => setIsExpanded(!isExpanded)}
          className={`text-lg mt-2 text-justify ${
            !isExpanded && showSeeMore ? "line-clamp-4" : ""
          }`}
        >
          {tweet.body}
        </Text>

        {showSeeMore && (
          <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
            <Text className="text-blue-500 text-xs mt-1">
              {isExpanded ? "Ver menos" : "Ver mais"}
            </Text>
          </TouchableOpacity>
        )}

        {/* Imagem */}
        {tweet.image && <MediaViewer files={tweet} />}

        {/* Ações */}
        <View className="flex-row justify-start gap-6 items-center">
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleLikedButton}
            className="flex-row items-center gap-1"
          >
            <FontAwesome
              name={liked ? "heart" : "heart-o"}
              size={20}
              color={liked ? colors.red[900] : "#666"}
            />
            <Text className="text-sm font-extrabold">{likesCount}</Text>
          </TouchableOpacity>
          {NoRediretOfComents ? (
            <TouchableOpacity
              activeOpacity={1}
              className="flex-row items-center gap-1"
            >
              <FontAwesome name="comment-o" size={20} color={"#666"} />
              <Text className="text-sm text-blue-800 font-extrabold">{counterComent ?? 0}</Text>
            </TouchableOpacity>
          ) : (
            <>
              {!hideComent && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push(`/tweet/${tweet.id}`)}
                  className="flex-row items-center gap-1"
                >
                  <FontAwesome name="comment-o" size={20} color={"#666"} />
                  <Text className="text-sm">{counterComent ?? 0}</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </View>
    </View>
  );
}

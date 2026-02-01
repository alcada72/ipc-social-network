import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { TweetProfile } from "@/types/tweet";
import { User } from "@/types/user";
import { getSlug } from "@/utils/auth";
import { formatRelativeTime } from "@/utils/format-ralative";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import MediaViewerProfile from "../ui/MindiaViewProfile";

type Props = {
  tweet: TweetProfile;
  UserTweet: User;
  hideComent?: boolean;
  counterComent?: number;
  deleteTweeet: () => void;
};

export default function TweetProfileItem({
  tweet,
  hideComent,
  UserTweet,
  counterComent,
  deleteTweeet,
}: Props) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(tweet.likes.length);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [me, setMe] = useState(false);
  const showSeeMore = tweet.body && tweet.body.length > 120;
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const slug = await getSlug();
      if (slug === tweet.userSlug) {
        setMe(true);
      }
      if (slug) {
        setLiked(tweet.likes.some((like) => like.userSlug === slug));
        setLikesCount(tweet.likes.length);
      }
    })();
  }, [tweet.likes, tweet.userSlug]);

  const handleLikedButton = async () => {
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
        <TouchableOpacity activeOpacity={0.9} className="size-14 ">
          <Image
            source={{
              uri: `${baseURL}${UserTweet.avatar}`,
            }}
            className="size-full rounded-full border"
          />
        </TouchableOpacity>
        <View className="bg-gray-600 w-[1px] rounded-full flex-1"></View>
      </View>
      {/* Conteúdo */}
      <View className="flex-1 gap-2">
        <View className="flex flex-row items-center justify-between">
          {/* Nome e tempo */}
          <View className="flex-col flex-wrap items-start justify-center gap-1">
            <Text numberOfLines={1} className="font-semibold text-xl text-gray-950">
              {UserTweet.name}
            </Text>

            <Text className="text-gray-500 text-sm gap-2">
              @{tweet.userSlug} ·
              {tweet.createdAT ? formatRelativeTime(tweet.createdAT) : "agora"}
            </Text>
          </View>
          {me && (
            <View style={{ position: "relative" }}>
              <TouchableOpacity onPress={() => setShowMoreMenu(!showMoreMenu)}>
                <Feather name="more-vertical" size={19} />
              </TouchableOpacity>

              <View style={{ position: "relative", marginTop: 3 }}>
                {showMoreMenu && (
                  <View
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 90,
                      zIndex: 10,
                    }}
                    className="bg-slate-200 p-2 flex rounded-xl items-end justify-center gap-2"
                  >
                    <TouchableOpacity
                      className="flex flex-row gap-2 justify-center items-center"
                      onPress={() => {
                        Alert.alert(
                          "Eliminar publicação",
                          "Deseja realmente Deletar está Publicação?",
                          [
                            { text: "Não", style: "cancel" },
                            {
                              text: "Sim, desejo",
                              style: "destructive",
                              onPress: deleteTweeet,
                            },
                          ]
                        );
                      }}
                    >
                      <Feather
                        name="archive"
                        size={15}
                        color={colors.red[900]}
                      />
                      <Text className="text-red-700 text-lg">Deletar</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          )}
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
           {tweet && tweet.image && <MediaViewerProfile files={tweet} />} 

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
            <Text className="text-sm">{likesCount}</Text>
          </TouchableOpacity>

          {!hideComent && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push(`/tweet/${tweet.id}`)}
              className="flex-row items-center gap-1"
            >
              <FontAwesome name="comment-o" size={20} color="#666" />
              <Text className="text-sm">{counterComent ?? 0}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

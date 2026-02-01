import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { followers, User } from "@/types/user";
import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import Loading from "../ui/loading";
type Props = {
  users: User;
};

export default function SugestoinsItem({ users }: Props) {
  const [following, setFollowing] = useState(
    () =>
      users.followers?.some(
        (follower: followers) => follower.user1Slug === users?.slug
      ) ?? false
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFollowing(
      users.followers?.some(
        (follower: followers) => follower.user1Slug === users?.slug
      ) ?? false
    );
  }, [users.followers, users.slug]);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/user/${users.slug}/follow`);
      setFollowing(res.data.following);
    } catch (err) {
      console.error("Erro ao seguir:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-row items-center justify-between py-2 gap-4 border-b-[0.2px] border-gray-600">
      <View className="flex-row gap-3 max-w-[80%] overflow-hidden truncate ml-2">
        <Link
          href={`/profile/${users.slug}/profile`}
          className="size-14 rounded-full overflow-hidden"
        >
          <Image
            source={{ uri: baseURL + users.avatar }}
            className="size-full rounded-full object-cover"
            resizeMode="cover"
          />
        </Link>
        <Link href={`/profile/${users.slug}/profile`}>
          <View
            style={{
              flexDirection: "column",
              overflow: "hidden",
              width: "100%",
            }}
          >
            <Text
              numberOfLines={1}
              className="text-2xl text-gray-900 max-w-[87%] truncate overflow-hidden"
            >
              {users.name}
            </Text>
            <Text
              numberOfLines={1}
              className=" text-gray-600 text-lg max-w-[91%]"
            >
              @{users.slug}
            </Text>
          </View>
        </Link>
      </View>
      <TouchableOpacity
        disabled={loading ? true : false}
        onPress={handleClick}
        activeOpacity={0.7}
        style={{
          flexDirection: "row",
          width: "20%",
          borderRadius: 8,
          marginRight: 10,
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {loading ? (
          <Loading />
        ) : (
          !following && (
            <Feather name="user-plus" size={30} color={colors.primary} />
          )
        )}
      </TouchableOpacity>
    </View>
  );
}

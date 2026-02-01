import { useAuth } from "@/context/AuthContext";
import baseURL from "@/service/baseUrl";
import { User } from "@/types/user";
import { formatIconLink } from "@/utils/formate_links_Icons";
import React from "react";
import { Image, Linking, Text, TouchableOpacity, View } from "react-native";
import { FollowButton } from "../ui/ButonFellow";
type Props = {
  profile: User | null;
};

export default function ProfileInfo({ profile }: Props) {
  const { user } = useAuth();

  if (!profile) return null;

  const isMe = user?.slug === profile.slug;
  
  return (
    <View
      className="border-b-[0.5px] border-b-gray-900 pb-5"
      style={{ paddingBottom: 20 }}
    >
      {profile.cover ? (
        <TouchableOpacity activeOpacity={0.9}>
          <Image
            source={{ uri: baseURL + profile.cover }}
            style={{ width: "100%", height: 200 }}
          />
        </TouchableOpacity>
      ) : (
        <View
          style={{ width: "100%", height: 200, backgroundColor: "#222" }}
        ></View>
      )}

      <View
        style={{
          paddingHorizontal: 20,
          marginTop: -100,
          alignItems: "center",
        }}
      >
        <TouchableOpacity activeOpacity={0.9}>
          <Image
            source={{ uri: baseURL + profile.avatar }}
            style={{
              width: 160,
              height: 160,
              borderRadius: 100,
              objectFit: "cover",
              borderWidth: 3,
              borderColor: "#ddd",
              backgroundColor: "rgba(255, 255, 255, 1)",
            }}
          />
        </TouchableOpacity>
        <Text
          numberOfLines={2}
          style={{
            color: "#000",
            fontWeight: "bold",
            fontSize: 30,
            marginTop: 10,
            textAlign: "center",
            maxWidth: "90%",
          }}
        >
          {profile.name}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            color: "#444",
            fontSize: 16,
            textAlign: "center",
            maxWidth: "90%",
          }}
        >
          @{profile.slug}
        </Text>
      </View>

      {profile.bio && (
        <Text
          style={{
            color: "#000",
            fontSize: 16,
            paddingHorizontal: 20,
            marginTop: 10,
          }}
        >
          {profile.bio}
        </Text>
      )}

      {profile.link && (
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            marginTop: 10,
            gap: 3,
          }}
          onPress={() => Linking.openURL(profile.link!)}
        >
          {formatIconLink(profile.link)}
          <Text style={{ color: "#4ea1ff", fontSize: 16 }}>{profile.link}</Text>
        </TouchableOpacity>
      )}

      <View
        style={{
          flexDirection: "row",
          gap: 20,
          paddingHorizontal: 20,
          marginVertical: 10,
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <TouchableOpacity activeOpacity={0.7} className="flex flex-row gap-2">
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}>
            {profile.following?.length ?? 0}
          </Text>
          <Text numberOfLines={1} style={{ color: "#333", fontSize: 16 }}>
            a seguir
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} className="flex flex-row gap-2">
          <Text
            style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}
            numberOfLines={0.1}
          >
            {profile.followers?.length ?? 0}
          </Text>
          <Text numberOfLines={1} style={{ color: "#333", fontSize: 16 }}>
            {profile.followers && profile.followers?.length !== 1
              ? " seguidores"
              : " seguidor"}
          </Text>
        </TouchableOpacity>
      </View>

      {!isMe && (
        <FollowButton slug={profile.slug} followers={profile.followers} />
      )}
    </View>
  );
}

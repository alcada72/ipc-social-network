import { useCurrentUser } from "@/hooks/correntUser";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { followers } from "@/types/user";
import { SendMessageButton } from "./buttonSendMensagem";
import Loading from "./loading";

type Props = {
  slug: string;
  followers: any;
};

export function FollowButton({ slug, followers }: Props) {
  const currentUser = useCurrentUser();
  const [following, setFollowing] = useState(
    () =>
      followers?.some(
        (follower: followers) => follower.user1Slug === currentUser?.slug
      ) ?? false
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFollowing(
      followers?.some(
        (follower: followers) => follower.user1Slug === currentUser?.slug
      ) ?? false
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
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        marginTop: 15,
        paddingHorizontal: 20,
      }}
    >
      <TouchableOpacity
        onPress={handleClick}
        activeOpacity={0.7}
        style={{
          flexDirection: "row",
          backgroundColor: following ? "#1d9bf0" : "#202937",
          padding: 10,
          borderRadius: 8,
          marginRight: 10,
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          flex: 1,
        }}
      >
        {loading ? (
          <Loading />
        ) : following ? (
          <>
            <Feather name="check" size={20} color={colors.text.primary} />
            <Text style={{ color: "white", fontSize: 18 }}>Seguindo</Text>
          </>
        ) : (
          <>
            <Feather name="user-plus" size={20} color={colors.text.primary} />
            <Text style={{ color: "white", fontSize: 18 }}>Seguir</Text>
          </>
        )}
      </TouchableOpacity>

      {following && <SendMessageButton slug={slug} />}
    </View>
  );
}

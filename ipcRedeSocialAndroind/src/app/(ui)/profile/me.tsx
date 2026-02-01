import UserHomeNavigationComposer from "@/components/home/userHomeNavigationComposer";
import ProfileInfo from "@/components/profile/profile_info";
import { TweetProfile } from "@/components/profile/tweetProfile";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { useAuth } from "@/context/AuthContext";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { User } from "@/types/user";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function UserMeProfile() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<User>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadProfile = async () => {
    if (!user?.slug) return;
    try {
      const response = await api.get(`/user/${user.slug}`);
      setProfile(response.data.user);
    } catch (err) {
      console.log("Erro ao carregar perfil:", err);
      setError(true); // não navega direto aqui
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);
  if ((!loading && !user) || !profile) {
    return null;
  }

  return (
    <SafeAreaView edges={["left", "top", "right"]} style={styles.container}>
      <GeneralHeader>
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text className="text-2xl font-medium" numberOfLines={1}>
              {profile?.name}
            </Text>
            <Text className="text-gray-700" numberOfLines={1}>
              @{profile?.slug}
            </Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push(`/profile/${profile?.slug}/edit`)}
            >
              <Feather name="edit" size={20} color={colors.blue[900]} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                Alert.alert(
                  "Terminar Sessão",
                  "Deseja realmente terminar sessão?",
                  [
                    { text: "Não", style: "cancel" },
                    {
                      text: "Sim, desejo",
                      style: "destructive",
                      onPress: async () => await logout(),
                    },
                  ]
                )
              }
            >
              <Feather name="log-out" size={20} color={colors.red[900]} />
            </TouchableOpacity>
          </View>
        </View>
      </GeneralHeader>

      <TweetProfile
        tweetUser={profile}
        ListHeaderComponent={
          <>
            <ProfileInfo profile={profile} />
            <UserHomeNavigationComposer />
          </>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.text.primary,
    padding: 0,
  },
  header: {
    marginBottom: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000",
  },
  slug: {
    fontSize: 16,
    color: "#666",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#f2f2f2",
  },
  buttonText: {
    fontSize: 16,
    color: "#333",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
});

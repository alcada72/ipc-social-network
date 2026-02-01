import ProfileInfo from "@/components/profile/profile_info";
import { TweetProfile } from "@/components/profile/tweetProfile";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { useAuth } from "@/context/AuthContext";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { User } from "@/types/user";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { slug } = useLocalSearchParams();
  const { user, logout } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState<User>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadProfile = async () => {
    if (!slug) return;
    try {
      const response = await api.get(`/user/${slug}`);
      setProfile(response.data.user);
    } catch (err) {
      console.log("Erro ao carregar perfil:", err);
      setError(true); // não navega direto aqui
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const response = await api.get(`/user/${slug}`);
        if (mounted) setProfile(response.data.user);
      } catch (err) {
        console.log("Erro ao carregar perfil:", err);
        if (mounted) setError(true);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      mounted = false;
    };
  }, [slug]);

  // navegação só depois que o estado de erro é definido
  useEffect(() => {
    if (error) {
      router.replace("/(tabs)");
    }
  }, [error]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.text.primary,
        }}
      >
        <ActivityIndicator size="small" color="#888" />
      </View>
    );
  }

  if (!profile)
    return (
      <View style={styles.center}>
        <View className="flex-col items-center justify-center">
          <Feather name="wifi-off" color={colors.red[800]} size={50} />
          <Text style={styles.emptyText}>Verifique a sua Internet.</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          className="rounded-3xl bg-red-50 mt-10 py-2 px-4"
          onPress={loadProfile}
        >
          <Text className="text-gray-800 text-lg">Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );

  const isMe = user?.slug === profile.slug;

  return (
    <SafeAreaView
      edges={["left", "top", "right", "bottom"]}
      style={{ flex: 1, backgroundColor: colors.text.primary }}
    >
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
              {profile.name}
            </Text>
            <Text className="text-gray-700" numberOfLines={1}>
              @{profile.slug}
            </Text>
          </View>

          {isMe && (
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => router.push(`/profile/${slug}/edit`)}
              >
                <Feather name="edit" size={20} color={colors.blue[900]} />
              </TouchableOpacity>

              <TouchableOpacity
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
          )}
        </View>
      </GeneralHeader>

      <TweetProfile
        tweetUser={profile}
        ListHeaderComponent={<ProfileInfo profile={profile} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    width: "100%",
    height: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#999",
    marginTop: 16,
    fontSize: 16,
  },
  list: {
    backgroundColor: colors.white,
    paddingBottom: 0,
    flexGrow: 1,
  },
});

// /context/AuthContext.tsx

import OnbordingArea from "@/app/onboarding/onbordingArea";
import Loading from "@/components/ui/loading";
import imagePath from "@/constant/imagePath";
import api from "@/service/api";
import { deleteToken, GetOnBoarding, getSlug, getToken } from "@/utils/auth";
import * as SplashScreen from "expo-splash-screen";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Image, View } from "react-native";

type User = {
  name: string;
  slug: string;
  avatar?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  onboarding: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
  setUser: () => {},
  onboarding: false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [onboarding, setOnboarding] = useState(false);

  useEffect(() => {
    const start = async () => {
      try {
        await SplashScreen.preventAutoHideAsync();

        // 👉 Primeiro acesso
        const firstAccess = await GetOnBoarding();
        if (!firstAccess) {
          setOnboarding(true);
          return;
        }

        // 👉 Verificar login
        const token = await getToken();
        if (!token) return;

        const slug = await getSlug();
        if (!slug) return;

        const res = await api.get(`/user/${slug}`);
        if (res.status === 200) {
          setUser(res.data.user);
        }
      } catch (err) {
        console.log("Auth error:", err);
      } finally {
        setLoading(false);
        SplashScreen.hideAsync();
      }
    };

    start();
  }, []);

  const logout = async () => {
    await deleteToken();
    setUser(null);
  };

  /** 🔹 ENQUANTO CARREGA */
  if (loading)
    return (
      <>
        <Image
          style={{ flex: 1, width: "100%", height: "100%", backgroundColor: "#fff" }}
          resizeMode="cover"
          source={imagePath.splash}
        />
        <View style={{ position: "absolute", bottom: 200, left: 0, right: 0 }}>
          <Loading />
        </View>
      </>
    );

  /** 🔹 ONBOARDING (não redireciona) */
  if (onboarding) return <OnbordingArea />;

  /** 🔹 RENDER NORMAL SEM REDIRECTS */
  return (
    <AuthContext.Provider
      value={{ user, loading, logout, setUser, onboarding }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

import { AuthProvider } from "@/context/AuthContext";
import "@/styles/global.css";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-get-random-values";
import { enableScreens } from "react-native-screens";
import Middleware from "./middleware";

// Temporarily disable react-native-screens to avoid Known threading/drawing issues
// that can cause CalledFromWrongThreadException / IndexOutOfBounds on Android.
// If you'd rather enable the native screens optimizations, call enableScreens()
enableScreens(false);

SplashScreen.setOptions({
  duration: 2000,
  fade: true,
});

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" networkActivityIndicatorVisible />
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AuthProvider>
          <Middleware>
            <StatusBar style="dark" networkActivityIndicatorVisible />
            <Stack screenOptions={{ headerShown: false }} />
          </Middleware>
        </AuthProvider>
      </GestureHandlerRootView>
    </>
  );
}

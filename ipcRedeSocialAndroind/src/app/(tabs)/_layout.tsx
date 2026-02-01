import { useNotificationsCount } from "@/hooks/useNotificationsCount";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function Layout() {
  const { count } = useNotificationsCount();

  return (
    <Tabs
      screenOptions={{
        animation: "shift",
        headerShown: false,
        tabBarShowLabel: false,
        sceneStyle: { backgroundColor: colors.text.primary },
        tabBarActiveTintColor: colors.blue[700],
        tabBarInactiveTintColor: colors.blue[300],
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.text.primary,
          borderTopWidth: 0.5,
          borderTopColor: colors.gray[500],
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="message"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="message-circle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sugestions"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="user-plus" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="inbox" size={size} color={color} />
          ),
          tabBarBadge: count > 0 ? count : undefined,
          tabBarBadgeStyle: {
            color: colors.text.primary,
            fontWeight: "bold",
            backgroundColor: colors.red[900],
          },
        }}
      />

      <Tabs.Screen
        name="userprofile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

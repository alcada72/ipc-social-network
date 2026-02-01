import { useNotificationsCount } from "@/hooks/useNotificationsCount";
import api from "@/service/api";
import { Notification } from "@/types/notification";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { SugestionsItemSkeleton } from "../ui/sugestionsSkaleton";
import NotificationsItem from "./notificationsItem";

export default function NotificationsArea() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { count } = useNotificationsCount();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchNotifications = async () => {
    setIsRefreshing(true);
    const res = await api.get("/notifications", {});
    setNotifications(res.data);
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const onRefresh = useCallback(() => {
    fetchNotifications();
  }, []);
  if (notifications.length === 0) {
    return (
      <View className="flex-1 flex flex-col gap-3 p-6 pt-0 w-full">
        <Text className="text-center text-gray-500 mt-4">
          Não tem Nenhuma Notificação
        </Text>
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
      </View>
    );
  }
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        scrollEnabled={true}
        data={notifications}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={["#1d9bf0"]}
            tintColor={"#1d9bf0"}
          />
        }
        contentContainerStyle={{
          paddingHorizontal: 20,
        }}
        renderItem={({ item }) => <NotificationsItem notifyData={item} />}
      />
    </View>
  );
}

import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { Notification } from "@/types/notification";
import { formatRelativeTime } from "@/utils/format-ralative";
import { formatarNotification } from "@/utils/formate-message-notification";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
type Props = {
  notifyData: Notification;
};

export default function NotificationsItem({ notifyData }: Props) {
  const { mensagem, link } = formatarNotification(notifyData);
  const openNotifications = async () => {
    await api.put(`/notification/${notifyData.id}/read`);
    router.push(link as any);
  };
  return (
    <View className="flex-row py-2 border-b-[0.2px] border-gray-600">
      <View className="flex-row gap-3 w-full">
        <TouchableOpacity
          className="size-12 rounded-full object-cover overflow-hidden border border-gray-800 "
          onPress={() => {
            router.navigate(`/profile/${notifyData.sender.slug}/profile`);
          }}
        >
          <Image
            source={{ uri: baseURL + notifyData.sender.avatar }}
            className="size-full rounded-full object-cover"
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1 }}
          activeOpacity={0.7}
          onPress={openNotifications}
        >
          <View style={{ flexDirection: "column", overflow: "hidden" }}>
            <Text
            allowFontScaling
              numberOfLines={1}
              className="text-2xl text-gray-900 max-w-[91%]"
            >
              {notifyData.sender.name}
            </Text>
            <Text
              numberOfLines={1}
              className=" text-gray-600 text-lg max-w-[91%]"
            >
              {mensagem}
            </Text>
          </View>
        </TouchableOpacity>
        <View className="flex-row justify-center items-center gap-2">
          <Text className="text-gray-500 text-sm">
            {formatRelativeTime(notifyData.createdAt)}
          </Text>
          {!notifyData.isRead && (
            <View className="bg-blue-600 size-2 rounded-full"></View>
          )}
        </View>
      </View>
    </View>
  );
}

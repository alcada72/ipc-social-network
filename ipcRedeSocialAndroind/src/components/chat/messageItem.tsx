import { Chat } from "@/types/chat";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";
type Props = {
  chat: Chat; // Replace 'any' with the actual chat type
  lastMessage: string;
  displayName: string;
  avatar: string;
};

export default function MessageItem({
  chat,
  lastMessage,
  displayName,
  avatar,
}: Props) {
  return (
    <View className="flex-row py-2 border-b-[0.2px] border-gray-600">
      <View className="flex-row gap-3 w-full">
        <Link
          href={`/(ui)/messages/${chat.id}`}
          className="size-14 rounded-full overflow-hidden"
        >
          <Image
            source={{ uri: avatar }}
            className="size-full rounded-full object-cover"
            resizeMode="cover"
          />
        </Link>
        <Link href={`/(ui)/messages/${chat.id}`}>
          <View style={{ flexDirection: "column", overflow: "hidden",width:"100%" }}>
            <Text
              numberOfLines={1}
              className="text-2xl text-gray-900 max-w-[91%]"
            >
              {displayName}
            </Text>
            <Text
              numberOfLines={1}
              className=" text-gray-600 text-lg max-w-[90%]"
            >
              {lastMessage}
            </Text>
          </View>
        </Link>
      </View>
    </View>
  );
}

import { useCurrentUser } from "@/hooks/correntUser";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function UserHomeNavigationComposer() {
  const currentUser = useCurrentUser();
  return (
    <View className="px-4 pb-2 h-16 border-b-[0.2px] border-b-gray-500 w-full mt-3 flex-row gap-2 items-center justify-between">
      <Link
        href={`/(ui)/profile/me`}
        className="size-11 rounded-full overflow-hidden bg-gray-200"
      >
        {currentUser ? (
          <Image
            source={{ uri: baseURL + currentUser?.avatar }}
            className="size-full rounded-full object-cover bg-gray-200"
          />
        ) : (
          <View className="animate-pulse size-full rounded-full object-cover"></View>
        )}
      </Link>
      <Link
        href={"/(ui)/tweet/composer"}
        className="flex-1 w-full h-11 bg-gray-400/10 rounded-3xl items-center flex justify-center"
      >
        <View>
          <Text className="pl-2 size-full text-start mt-2 text-lg text-gray-500">
            Em que estás a pensar?
          </Text>
        </View>
      </Link>
      <TouchableOpacity onPress={() => router.push("/(ui)/tweet/composer")}>
        <Feather name="image" size={20} color={colors.green[900]} />
      </TouchableOpacity>
    </View>
  );
}

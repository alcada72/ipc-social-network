import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import Logo from "../ui/logo";

export default function HomeHeader() {
  return (
    <View className="p-2 px-4 border-b-[0.2px] border-b-gray-800 flex flex-col justify-center items-center w-screen">
      <View className="flex flex-row w-full items-center justify-between">
        <Logo size={1} showLabel />
        <View className="flex flex-row gap-5 items-center">
          <TouchableOpacity
            className="p-px bg-gray-400/10  rounded-full flex size-9 items-center justify-center"
            onPress={() => router.push("/search/search")}
          >
            <Feather name="search" size={25} color={colors.blue[500]} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

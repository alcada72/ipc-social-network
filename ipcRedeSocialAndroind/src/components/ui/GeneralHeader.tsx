import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";

type Props = {
  children: React.ReactNode;
};

export default function GeneralHeader({ children }: Props) {
  const r =useRouter()
  return (
    <View
      className="py-4 p-0 flex-row items-center border-b-[0.1px] border-gray-900"
      style={{ backgroundColor: colors.text.primary }}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        className="pr-2"
        onPress={() => r.back()}
      >
        <Feather name="chevron-left" size={30} color={colors.text.secondary} />
      </TouchableOpacity>
      <View className="flex-1">{children}</View>
    </View>
  );
}

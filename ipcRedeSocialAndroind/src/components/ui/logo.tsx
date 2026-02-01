import imagePath from "@/constant/imagePath";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
type Props = {
  size: number;
  showLabel?: boolean;
};
export default function Logo({ showLabel, size }: Props) {
  return (
    <View className="flex flex-row items-center gap-3">
      <TouchableOpacity activeOpacity={0.7} onPress={()=>{}} >
        <Image
          source={imagePath.logo}
          className={`${size?'size-12':'size-12'}`}
        />
      </TouchableOpacity>
      {showLabel && (
        <Text className="text-4xl font-black text-gray-700">I.P.C</Text>
      )}
    </View>
  );
}

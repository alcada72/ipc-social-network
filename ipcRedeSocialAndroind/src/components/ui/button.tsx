import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
type Props = {
  onclick?: () => void;
  label: string;
  disabled?: boolean;
};
export default function Button({ label, onclick, disabled = false }: Props) {
  return (
    <TouchableOpacity
    disabled={disabled}
      className="rounded-3xl w-full h-14 max-h-full overflow-hidden"
      onPress={onclick}
      activeOpacity={0.9}
    >
      <View className="size-full bg-blue-500 flex justify-center items-center">
        <Text allowFontScaling={false} className="text-white text-lg font-bold">{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

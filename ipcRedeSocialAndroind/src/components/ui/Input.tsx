import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

type Props = TextInputProps & {
  placeholder: string;
  value?: string;
  filled?: boolean;
  password?: boolean;
  onChange?: (s: string) => void;
  onEnter?: () => void;
};

export default function Input({
  placeholder,
  password = false,
  value = "",
  filled = false,
  onChange,
  onEnter,
  ...rest
}: Props) {
  const [showPassword, setShowPassword] = useState(true);

  return (
    <View
      className={`w-full border-2 h-14 border-blue-600 rounded-3xl flex flex-row items-center justify-between ${
        filled ? "bg-gray-500 text-white border-gray-500" : "bg-transparent"
      } `}
    >
      <TextInput
        className="flex-1 outline-none text-gray-900  bg-transparent h-full px-4 placeholder-gray-400 text-[17px]"
        placeholder={placeholder}
        placeholderTextColor={"#222"}
        value={value ?? ""}
        onChangeText={onChange}
        secureTextEntry={password && showPassword}
        {...rest}
      />
      {password && (
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          className="mr-3"
        >
          <Feather
            name={showPassword ? "eye" : "eye-off"}
            size={25}
            color={colors.gray[600]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

import SigninForm from "@/components/auth/signinForm";
import Logo from "@/components/ui/logo";
import { colors } from "@/styles/colors";
import React from "react";
import { ScrollView, Text, View } from "react-native";

export default function Signin() {
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      style={{
        flex: 1,
        paddingTop: 30,
        paddingHorizontal: 10,
        backgroundColor: colors.text.primary,
        height:"100%"
      }}
   
    >
      <View className="w-full h-full flex flex-coll items-start gap-5 justify-center mt-[20%] ">
        <View className="flex w-full gap-2">
          <Logo size={12} showLabel />
          <Text className="text-gray-700 text-lg">Entre em sua conta</Text>
        </View>
        <SigninForm/>
      </View>
    </ScrollView>
  );
}

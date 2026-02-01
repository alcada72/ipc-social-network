import imagePath from "@/constant/imagePath";
import { colors } from "@/styles/colors";
import { SetOnBoarding } from "@/utils/auth";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
const { width, height } = Dimensions.get("window");
const slides = [
  {
    id: 0,
    image: imagePath.on1,
  },
  {
    id: 1,
    image: imagePath.on2,
  },
  {
    id: 2,
    image: imagePath.on3,
  },
];

export default function OnbordingArea() {
  const [page, setPage] = useState(0);
  const next = async () => {
    if (page < slides.length - 1) {
      setPage(page + 1);
    } else {
      await SetOnBoarding();
      router.replace("/(auth)/signin");
    }
  };

  const prev = async () => {
    if (page < slides.length + 1) {
      setPage(page - 1);
    } else {
    }
  };

  const pular = async () => {
    await SetOnBoarding();
    router.replace("/(auth)/signin");
  };

  return (
    <View
      style={{
        flex: 1,
        width,
        height,
        position: "relative",
        overflow: "hidden",
        backgroundColor: colors.text.primary,
      }}
    >
      <Image
        source={slides[page].image}
        className="size-full rounded-full object-cover"
        resizeMode="contain"
        style={{ flex: 1, width, height }}
      />
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          width,
          position: "absolute",
          top: height * 0.1 - 50,
          paddingHorizontal: 20,
          justifyContent: page > 0 ? "space-between" : "flex-end",
          alignItems: "flex-start",
        }}
      >
        {page > 0 && (
          <TouchableOpacity className="rounded-3xl" onPress={prev}>
            <Feather name="arrow-left" size={27} />
          </TouchableOpacity>
        )}

        <TouchableOpacity className="rounded-3xl" onPress={pular}>
          <Text className="text-end text-black text-xl">Pular</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          width,
          position: "absolute",
          bottom: height * 0.1,
          paddingHorizontal: 30,
        }}
      >
        <View className=" flex flex-row mb-3 w-full items-center gap-3 justify-center">
          {slides.map((_, i) => (
            <View
              key={i}
              className={`size-2 bg-blue-950 rounded-full ${page === i ? "opacity-100" : "opacity-50"}`}
            />
          ))}
        </View>

        <TouchableOpacity
          className="py-2 px-5 bg-blue-700 rounded-3xl"
          onPress={next}
        >
          <Text className="text-center text-white text-xl">
            {page === slides.length - 1 ? "Começar" : "Próximo"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

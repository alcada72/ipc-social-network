import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { StoryGroup } from "@/types/story";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

interface Props {
  group: StoryGroup;
  index: number; // <-- ADICIONADO
}

const { width } = Dimensions.get("window");

export default function StoryItem({ group, index }: Props) {
  const thumbnail =
    group.stories[group.stories.length - group.stories.length].image;
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "/(ui)/story/[params]",
          params: { params: index },
        })
      }
    >
      <View
        style={{
          width: width * 0.2 + 30,
          height: width / 2 - 20,
          borderRadius: 16,
          marginHorizontal: 5,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#ddd",
        }}
      >
        <Image
          source={{ uri: baseURL + thumbnail }}
          resizeMode="cover"
          blurRadius={5}
          style={{ width: "100%", height: "100%" }}
        />

        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.2)",
            justifyContent: "space-between",
            padding: 5,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 55,
                height: 55,
                padding: 2,
                borderRadius: 999,
                borderColor: colors.blue[700],
                borderWidth: 3,
                backgroundColor: "#0002",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: baseURL + group.user.avatar }}
                resizeMode="cover"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: colors.cardBackground,
                }}
              />
            </View>
            <Text
              allowFontScaling={false}
              numberOfLines={1}
              style={{
                color: colors.white,
                fontSize: 12,
                backgroundColor: colors.blue[700],
                padding: 5,
                borderRadius: 5,
              }}
            >
              {group.stories.length}
            </Text>
          </View>

          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={{ width: "100%", color: colors.white, fontSize: 15 }}
          >
            {group.user.name}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { StoryGroup } from "@/types/story";
import { formatRelativeTime } from "@/utils/format-ralative";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

interface Props {
  storyGroups: StoryGroup[];
  initialIndex?: number;
  onClose: () => void;
  durationPerStory?: number; // duração em ms
}

type FlattenedStory = {
  user: StoryGroup["user"];
  image: string;
  id: string;
  createdAt: string;
  caption: string;
};

export default function StoryViewer({
  storyGroups,
  initialIndex = 0,
  onClose,
  durationPerStory = 5000,
}: Props) {
  const [index, setIndex] = useState(initialIndex);
  const progress = useRef(new Animated.Value(0)).current;

  // Flatten stories
  const flattenedStories: FlattenedStory[] = [];
  storyGroups.forEach((group) =>
    group.stories.forEach((story) => {
      flattenedStories.push({
        id: story.id,
        image: story.image,
        user: group.user,
        createdAt: story.createdAt,
        caption: story.caption,
      });
    })
  );

  const startProgress = () => {
    progress.setValue(0);

    Animated.timing(progress, {
      toValue: 1,
      duration: durationPerStory,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (!finished) return;

      if (index < flattenedStories.length - 1) {
        setIndex(index + 1);
      } else {
        onClose();
      }
    });
  };
  const currentStory = flattenedStories[index];
  const Visualizer = async () => {
    try {
      await api.post(`/stories/${currentStory.id}/view`);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (storyGroups.length === 0) {
      return router.back();
    }
    Visualizer();
    startProgress();
  }, [index]);

  // Swipe
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 60 && index > 0) {
          setIndex(index - 1); // voltar
        } else if (gesture.dx < -60) {
          if (index < flattenedStories.length - 1) setIndex(index + 1);
          else onClose();
        }
      },
    })
  ).current;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        position: "relative",
      }}
      {...panResponder.panHandlers}
    >
      {/* Barra de progresso */}
      <View
        style={{
          position: "absolute",
          top: 40,
          width: "100%",
          flexDirection: "row",
          paddingHorizontal: 5,
          gap: 5,
        }}
      >
        {flattenedStories.map((_, i) => {
          const widthAnim = progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, width / flattenedStories.length - 4],
          });

          return (
            <View
              key={i}
              style={{
                flex: 1,
                height: 3,
                backgroundColor: "rgba(0,0,0,0.8)",
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  height: 3,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  width: "100%",
                }}
              >
                {i === index && (
                  <Animated.View
                    style={{
                      height: 3,
                      backgroundColor: "white",
                      width: widthAnim,
                    }}
                  />
                )}

                {i < index && (
                  <View
                    style={{
                      height: 3,
                      backgroundColor: "white",
                      width: "100%",
                    }}
                  />
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* Imagem do story */}
      <Image
        source={{ uri: baseURL + currentStory.image }}
        resizeMode="contain"
        style={{ width: width, height: height }}
      />

      {/* Usuário */}
      <View
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          backgroundColor: "rgba(0,0,0,0.3)",
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
        }}
      >
        {/* Botão voltar */}
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="chevron-left" size={30} color={colors.white} />
        </TouchableOpacity>
        <Image
          source={{ uri: baseURL + currentStory.user.avatar }}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.cardBackground,
          }}
        />
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            overflow: "hidden",
            width: "80%",
          }}
        >
          <TouchableOpacity
            style={{
              overflow: "hidden",
            }}
          >
            <Text
              allowFontScaling={false}
              numberOfLines={1}
              style={{
                color: colors.white,
                fontWeight: "700",
                fontSize: 16,
                maxWidth: 210,
              }}
            >
              {currentStory.user.name}
            </Text>
            <Text style={{ color: colors.white, fontSize: 12, maxWidth: 210 }}>
              @{currentStory.user.slug}
            </Text>
          </TouchableOpacity>

          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={{ color: colors.white, fontSize: 16 }}
          >
            {formatRelativeTime(currentStory.createdAt)}
          </Text>
        </View>
      </View>
      {currentStory.caption && (
        <View
          style={{
            position: "absolute",
            bottom: 60,
            left: 0,
            backgroundColor: "rgba(0,0,0,0.3)",
            alignItems: "center",
            gap: 5,
            width: "100%",
          }}
        >
          <Text
            style={{ color: colors.white, fontSize: 16, textAlign: "center" }}
          >
            {currentStory.caption}
          </Text>
        </View>
      )}
    </View>
  );
}

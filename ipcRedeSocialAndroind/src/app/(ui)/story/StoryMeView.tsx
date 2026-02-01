import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { StoryMe } from "@/types/story";
import { Feather } from "@expo/vector-icons";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function StoryMeView() {
  const { index } = useLocalSearchParams<{ index: string }>();
  const router = useRouter();

  const [stories, setStories] = useState<StoryMe[]>([]);
  const [showVisualizer, setshowVisualizer] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(Number(index) || 0);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  /** Buscar todos os stories do usuário */
  const fetchMyStories = async () => {
    try {
      setLoading(true);
      const response = await api.get("/stories/me");
      setStories(response.data || []);
    } catch (error) {
      console.log("Erro ao buscar stories", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyStories();
  }, [index]);

  const story = stories[currentIndex];

  if (loading || !story) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.white,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size={40} color={colors.white} />
      </View>
    );
  }

  /** Navegar para próximo story */
  const nextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setshowVisualizer(false);
    }
  };

  /** Navegar para story anterior */
  const prevStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setshowVisualizer(false);
    }
  };

  return (
    <SafeAreaView
      edges={["left", "top", "right"]}
      style={{ height, width, backgroundColor: colors.white }}
    >
      <View
        style={{
          flex: 1,
          height,
          width,
          backgroundColor: colors.gray[900],
          position: "relative",
        }}
      >
        {/* Botão voltar */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            zIndex: 11,
            backgroundColor: "#333",
            padding: 8,
            borderRadius: 999,
          }}
        >
          <Feather name="chevron-left" size={28} color={colors.white} />
        </TouchableOpacity>

        {/* Imagem do story */}
        <Image
          source={{ uri: baseURL + story.image }}
          style={{
            width,
            height,
            resizeMode: "contain",
          }}
        />

        {/* Botões de navegação (próximo / anterior) */}
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            flexDirection: "row",
            zIndex: 10,
          }}
        >
          {/* Anterior */}
          <TouchableOpacity
            onPress={prevStory}
            disabled={currentIndex === 0}
            style={{ flex: 1 }}
          />

          {/* Próximo */}
          <TouchableOpacity
            onPress={nextStory}
            disabled={currentIndex === stories.length - 1}
            style={{ flex: 1 }}
          />
        </View>

        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            paddingBottom: 10,
            paddingHorizontal: 40,
            padding: 5,
            backgroundColor: "rgba(0,0,0,0.2)",
            alignItems: "center",
            gap: 5,
            width: "100%",
          }}
        >
          {story.caption && (
            <Text
              allowFontScaling={false}
              onPress={() => setIsExpanded(!isExpanded)}
              className={` ${!isExpanded ? "line-clamp-4" : ""}`}
              style={{
                color: colors.white,
                fontSize: 20,
                textAlign: !isExpanded ? "center" : "justify",
                fontWeight: "600",
                zIndex: 11,
              }}
            >
              {story.caption}
            </Text>
          )}

          <TouchableOpacity
            onPress={() => setshowVisualizer(!showVisualizer)}
            style={{ flexDirection: "row", zIndex: 11 }}
          >
            <Feather
              name={story.viewstories.length > 0 ? "eye" : "eye-off"}
              size={25}
              color={colors.white}
              style={{ margin: 2 }}
            />
            {story.viewstories.length > 0 && (
              <Text
                allowFontScaling={false}
                style={{
                  color: colors.white,
                  fontSize: 18,
                  fontWeight: "700",
                  marginBottom: 10,
                }}
              >
                {story.viewstories.length}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Informações do story */}
        {showVisualizer && story.viewstories.length > 0 && (
          <View
            style={{
              height,
              width,
              backgroundColor: "rgba(0,0,0,0.4)",
              position: "absolute",
              bottom: 0,
              alignItems: "flex-end",
              justifyContent: "flex-end",
              zIndex: 13,
            }}
          >
            <TouchableOpacity
              onPress={() => setshowVisualizer(!showVisualizer)}
              style={{
                position: "absolute",
                height,
                width,
                flex: 1,
                zIndex: 12,
              }}
            />

            <ScrollView
              style={{
                width,
                maxHeight: height * 0.4,
                left: 0,
                zIndex: 14,
                paddingBottom: 10,
                padding: 15,
                backgroundColor: colors.slate[100],
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}
            >
              <TouchableOpacity
                onPress={() => setshowVisualizer(!showVisualizer)}
                style={{
                  flex: 1,
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    backgroundColor: colors.blue[900],
                    height: 0,
                    padding: 2,
                    borderRadius: 17,
                    width: width * 0.5,
                  }}
                />
              </TouchableOpacity>
              {story.viewstories.length === 0 ? (
                <Text style={{ color: "#aaa", fontSize: 16 }}>
                  Ninguém viu este estado ainda.
                </Text>
              ) : (
                story.viewstories.map((v) => (
                  <View
                    key={v.id}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 8,
                      gap: 6,
                    }}
                  >
                    <Image
                      source={{ uri: baseURL + v.user.avatar }}
                      style={{
                        width: 45,
                        height: 45,
                        borderRadius: 999,
                      }}
                    />

                    <Link href={`/profile/${v.user.slug}/profile`}>
                      <View
                        style={{
                          flexDirection: "column",
                          overflow: "hidden",
                          width: "100%",
                        }}
                      >
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          className="text-2xl text-gray-900 max-w-[87%] truncate overflow-hidden"
                        >
                          {v.user.name}
                        </Text>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          className=" text-gray-600 text-lg max-w-[91%]"
                        >
                          @{v.user.slug}
                        </Text>
                      </View>
                    </Link>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

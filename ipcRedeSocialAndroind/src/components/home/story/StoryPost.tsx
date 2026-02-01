import { useCurrentUser } from "@/hooks/correntUser";
import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { StoryItem } from "@/types/story";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
export default function StoryPost() {
  const [stories, setStories] = useState<StoryItem[]>([]);

  const user = useCurrentUser();

  const router = useRouter();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      selectionLimit: 1,
      allowsEditing: true,
      base64: true,
      quality: 1,
    });

    if (!result.canceled) {
      setTimeout(() => {
        router.push({
          pathname: "/(ui)/story/[params]/composer",
          params: { params: result.assets[0].uri },
        });
      }, 0);
    }
  };

  const FecthStories = async () => {
    try {
      const response = await api.get("/stories/me");
      const data = response.data || [];
      setStories(data);
    } catch (error) {
      console.log("Erro ao buscar stories", error);
    }
  };

  useEffect(() => {
    (async () => {
      await FecthStories();
    })();
  }, [router]);

  useFocusEffect(
    useCallback(() => {
      FecthStories();
    }, [])
  );

  return (
    <>
      {!stories || stories.length === 0 || !stories[0]?.image ? (
        <TouchableOpacity onPress={pickImage} activeOpacity={0.7}>
          <View
            style={{
              width: width * 0.2 + 30,
              height: width / 2 - 20,
              borderRadius: 16,
              marginHorizontal: 5,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <View
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.3)",
                alignItems: "center",
                justifyContent: "center",
                padding: 5,
                gap: 10,
              }}
            >
              <View
                className="border-2 border-red-400"
                style={{
                  width: 80,
                  height: 80,
                  borderCurve: "circular",
                  borderColor: colors.blue[700],
                  backgroundColor: "#444",
                  borderWidth: 3,
                  borderRadius: 99999,
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <Image
                  source={{ uri: baseURL + user?.avatar }}
                  resizeMode="cover"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 99999,
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                />
                <View
                  style={{
                    position: "absolute",
                    bottom: -5,
                    right: -5,
                    padding: 1,
                    borderRadius: 9999,
                    backgroundColor: colors.blue[700],
                  }}
                >
                  <Feather name="plus" size={30} color={colors.white} />
                </View>
              </View>

              <Text
                allowFontScaling={false}
                numberOfLines={2}
                style={{
                  width: "100%",
                  color: colors.white,
                  fontSize: 17,
                  textAlign: "center",
                  fontWeight: "700",
                }}
              >
                Adcionar estado
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => router.push("/(ui)/story/listStories")}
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
              source={{ uri: baseURL + stories[0].image }}
              resizeMode="cover"
              borderRadius={5}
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
                  source={{ uri: baseURL + user?.avatar }}
                  resizeMode="cover"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: "#ddd",
                  }}
                />
              </View>

              <Text
                allowFontScaling={false}
                numberOfLines={2}
                style={{ width: "100%", color: colors.white, fontSize: 18 }}
              >
                O Meu Estado
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
}

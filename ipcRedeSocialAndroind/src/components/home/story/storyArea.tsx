import api from "@/service/api";
import { colors } from "@/styles/colors";
import { StoryFeedResponse } from "@/types/story";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
import StoryItem from "./storyItem";
import StoryPost from "./StoryPost";
import StorySkaleton from "./stprySkaleton";

const { width, height } = Dimensions.get("window");

export default function StoryArea() {
  const [stories, setStories] = useState<StoryFeedResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const FecthStories = async () => {
    try {
      setIsLoading(true);

      const response = await api.get("/feed/stories");

      const data: StoryFeedResponse = response.data.stories || [];
      setStories(data);
    } catch (error) {
      console.log("Erro ao buscar stories", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await FecthStories();
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      FecthStories();
    }, [])
  );

  if (!stories)
    return (
      <View style={{ flexDirection: "row" }}>
        <StorySkaleton />
        <StorySkaleton />
        <StorySkaleton />
      </View>
    );

  return (
    <View style={{ flexDirection: "row", justifyContent: "center" }}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal
        data={stories}
        style={{ marginVertical: 10 }}
        keyExtractor={(item) => item.user.slug} 
        renderItem={({ item, index }) => (
          <StoryItem group={item} index={index} />
        )} 
        ListHeaderComponent={<StoryPost />}
        ListFooterComponent={
          <>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                width: 100,
              }}
            >
              {stories.length > 0 && (
                <Text
                  style={{
                    fontSize: 16,
                    textAlign: "center",
                    color: colors.primary,
                  }}
                >
                  Não tem mais stories para visualizar
                </Text>
              )}
            </View>
            {stories.length === 0 && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <StorySkaleton />
                <View
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    width: 100,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      textAlign: "center",
                      color: colors.primary,
                    }}
                  >
                    Não tem stories para visualizar
                  </Text>
                </View>
              </View>
            )}
          </>
        }
        contentContainerStyle={styles.list}
      />

      {isLoading && stories.length === 0 && (
        <View style={{ flexDirection: "row" }}>
          <StorySkaleton />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    width: "100%",
    height: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#999",
    marginTop: 16,
    fontSize: 16,
  },
  list: {
    backgroundColor: colors.white,
    paddingBottom: 0,
    flexGrow: 1,
    alignItems: "center",
  },
});

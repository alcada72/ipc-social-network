import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { Feather } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HomeTweetItem from "../tweet/tweetHomeItem";
import Loading from "../ui/loading";
import StoryArea from "./story/storyArea";
import UserHomeNavigationComposer from "./userHomeNavigationComposer";

export const HomeFeed = () => {
  const [page, setPage] = useState(0);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [comments, setComments] = useState<{ [key: number]: number }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, seterrorMessage] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadFeed = useCallback(
    async (reset = false) => {
      // evita chamadas desnecessárias
      if (isLoading || (!hasMore && !reset)) return;
      setIsLoading(true);
      const currentPage = reset ? 0 : page;

      try {
        const response = await api.get(`/feed?page=${currentPage}&perPage=5`);
        const posts = response.data.tweets || [];

        if (posts.length === 0) {
          setHasMore(false);
          return;
        }

        setTweets((prev) => {
          // 🔸 Evita duplicados
          const novos = reset
            ? posts
            : posts.filter((p: Tweet) => !prev.some((e) => e.id === p.id));
          return reset ? novos : [...prev, ...novos];
        });
        // 🔸 Carrega contagem de comentários
        posts.forEach((post: Tweet) => {
          loadComments(post.id);
        });
        // Atualiza número da página só após sucesso
        setPage((prev) => (reset ? 1 : prev + 1));
      } catch (error) {
        seterrorMessage(true);
        console.error("❌ Erro ao buscar tweets:", error);
        setIsLoading(false);
        setIsRefreshing(false);
      } finally {
        setIsLoading(false);
        if (isRefreshing) setIsRefreshing(false);
      }
    },
    [page, isLoading, hasMore, isRefreshing]
  );

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    loadFeed();
  }, []);

  // 🔹 Inicializa ao abrir o aplicativo
  useEffect(() => {
    setTweets([]); // limpa ao mudar de perfil
    setPage(0);
    setHasMore(true);
    loadFeed(true);
  }, []);

  const loadComments = async (tweetId: number) => {
    try {
      const response = await api.get(`/tweet/${tweetId}/answers/count`);
      setComments((prev) => ({
        ...prev,
        [tweetId]: response.data.length,
      }));
    } catch (error) {
      console.error("Erro ao buscar comentários:", error);
      seterrorMessage(true);
    }
  };

  return (
    <>
      <FlatList
        scrollEnabled={true}
        data={tweets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>
          tweets.length !== 0 ? (
            <HomeTweetItem
              tweet={item}
              counterComent={comments[item.id] || 0}
            />
          ) : (
            <View>
              <View style={styles.center}>
                <Text style={styles.emptyText}>
                  Ainda não segui ninguem, o seu feed esta em branco
                </Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  className="rounded-3xl bg-blue-500 mt-10 py-2 px-4"
                >
                  <Text className="text-gray-800 text-lg">
                    Pessoas que talvez conheças
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )
        }
        onEndReached={() => !isLoading && hasMore && loadFeed()}
        onEndReachedThreshold={0.2}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={["#1d9bf0"]}
            tintColor={"#1d9bf0"}
          />
        }
        ListHeaderComponent={
          <>
            <UserHomeNavigationComposer />
            <StoryArea />
          </>
        }
        ListFooterComponent={isLoading ? <Loading /> : null}
        contentContainerStyle={styles.list}
      />

      {errorMessage && (
        <View style={styles.center}>
          <View className="flex-col items-center justify-center">
            <Feather name="wifi-off" color={colors.red[800]} size={50} />
            <Text style={styles.emptyText}>Verifique a sua Internet.</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            className="rounded-3xl bg-red-50 mt-10 py-2 px-4"
            onPress={onRefresh}
          >
            <Text className="text-gray-800 text-lg">Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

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
  },
});

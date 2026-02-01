import api from "@/service/api";
import { colors } from "@/styles/colors";
import { TweetProfile as Tweet } from "@/types/tweet";
import { User } from "@/types/user";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet } from "react-native";
import Loading from "../ui/loading";
import TweetProfileItem from "./tweetProfileItem";

type Props = {
  tweetUser: User;
  ListHeaderComponent?: React.ComponentType<any> | React.ReactElement | null;
};

export const TweetProfile = ({ tweetUser, ListHeaderComponent }: Props) => {
  const [page, setPage] = useState(0);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [comments, setComments] = useState<{ [key: number]: number }>({});
  const [hasMore, setHasMore] = useState(true);
  const { slug } = tweetUser;

  // 🔹 Flag para evitar setState após desmontagem
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // 🔹 Função para carregar tweets
  const loadUser = useCallback(
    async (reset = false) => {
      if (isLoading || (!hasMore && !reset)) return;

      setIsLoading(true);
      const currentPage = reset ? 0 : page;

      try {
        const response = await api.get(
          `/user/${slug}/tweets?page=${currentPage}`
        );
        const posts = response.data.tweets || [];

        if (!mountedRef.current) return; // evita setState após desmontagem

        if (posts.length === 0) {
          setHasMore(false);
          return;
        }

        setTweets((prev) => {
          const novos = reset
            ? posts
            : posts.filter((p: Tweet) => !prev.some((e) => e.id === p.id));
          return reset ? novos : [...prev, ...novos];
        });

        setPage(reset ? 1 : page + 1);

        // Carrega contagem de comentários
        posts.forEach((post: Tweet) => {
          loadComments(post.id);
        });
      } catch (error) {
        console.error("❌ Erro ao buscar tweets:", error);
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
          if (isRefreshing) setIsRefreshing(false);
        }
      }
    },
    [slug, page, hasMore, isLoading, isRefreshing]
  );

  // 🔹 Inicializa ao abrir perfil
  useEffect(() => {
    setTweets([]);
    setPage(0);
    setHasMore(true);
    loadUser(true);
  }, [slug]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const response = await api.get(`/user/${slug}/tweets?page=0`);
        if (mounted) setTweets(response.data.tweets);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  // 🔹 Função de refresh manual
  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    setHasMore(true);
    setPage(0);
    loadUser(true);
  }, [loadUser]);

  // 🔹 Exclusão de tweets (simplificada)
  const DeletarTweets = async (id: number) => {
    try {
      const res = await api.delete(`/tweet/${id}`);
      if (res.status === 200 && mountedRef.current) {
        onRefresh(); // já recarrega do zero
        Alert.alert("Publicação foi excluída com sucesso");
      }
    } catch (err) {
      console.error("Erro ao deletar:", err);
    }
  };

  // 🔹 Carrega comentários
  const loadComments = async (tweetId: number) => {
    try {
      const response = await api.get(`/tweet/${tweetId}/answers/count`);
      if (mountedRef.current) {
        setComments((prev) => ({
          ...prev,
          [tweetId]: response.data.length,
        }));
      }
    } catch (error) {
      console.error("Erro ao buscar comentários:", error);
    }
  };

  return (
    <FlatList
      data={tweets}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={({ item }) => (
        <TweetProfileItem
          tweet={item}
          UserTweet={tweetUser}
          counterComent={comments[item.id] || 0}
          deleteTweeet={() => DeletarTweets(item.id)}
        />
      )}
      onEndReached={() => !isLoading && hasMore && loadUser()}
      onEndReachedThreshold={0.2}
      ListFooterComponent={() => (isLoading ? <Loading /> : null)}
      ListHeaderComponent={ListHeaderComponent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          colors={["#1d9bf0"]}
          tintColor={"#1d9bf0"}
        />
      }
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.text.primary,
    paddingBottom: 0,
    flexGrow: 1,
  },
});

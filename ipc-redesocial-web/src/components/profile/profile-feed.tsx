"use client";
import api from "@/services/api";
import { Tweet, TweetProfile } from "@/types/tweet";
import { useEffect, useRef, useState } from "react";
import { TweetItem } from "../tweet/tweet-item";
import { TweetItemSkeleton } from "../tweet/tweet-skaleton";

type Props = {
  slug: string;
};

export const ProfileFeed = ({ slug }: Props) => {
  const [page, setPage] = useState(0);
  const [tweets, setTweets] = useState<TweetProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [comments, setComments] = useState<{ [key: number]: number }>({});
  const [hasMore, setHasMore] = useState(true);

  const loadRef = useRef<HTMLDivElement | null>(null);

  // 🔥 Carregar tweets
  async function loadUserTweets() {
    if (isLoading || !hasMore) return;

    setIsLoading(true);

    try {
      const response = await api.get(`/user/${slug}/tweets?page=${page}`);
      const posts = response.data.tweets || [];

      if (posts.length === 0) {
        setHasMore(false);
        return;
      }

      // evitar duplicações
      setTweets((prev) => [
        ...prev,
        ...posts.filter((p: Tweet) => !prev.some((e) => e.id === p.id)),
      ]);

      // carregar comentários dos novos tweets
      posts.forEach((tweet: Tweet) => loadComments(tweet.id));

      setPage((prev) => prev + 1);
    } catch (err) {
      console.log("Erro ao buscar tweets:", err);
    } finally {
      setIsLoading(false);
    }
  }

  // 🔥 ao trocar de usuário, reseta tudo
  useEffect(() => {
    setTweets([]);
    setPage(0);
    setHasMore(true);
  }, [slug]);

  // 🔥 recarregar quando perífil mudar
  useEffect(() => {
    loadUserTweets();
  }, [slug]);

  // 🔥 Infinite Scroll
  useEffect(() => {
    if (!loadRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadUserTweets();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loadRef.current);
    return () => observer.disconnect();
  }, [isLoading, hasMore, page]);

  // 🔥 Carregar comentários
  const loadComments = async (tweetId: number) => {
    try {
      const response = await api.get(`/tweet/${tweetId}/answers/count`);
      setComments((prev) => ({
        ...prev,
          [tweetId]: response.data.length,
      }));
    } catch (err) {
      console.log("Erro ao carregar comentários:", err);
    }
  };

  // 🔥 Deletar tweet
  const deleteTweet = async (id: number) => {
    try {
      const res = await api.delete(`/tweet/${id}`);
      if (res.status === 200) {
        setTweets([]);
        setPage(0);
        setHasMore(true);
        loadUserTweets();
        alert("Publicação apagada com sucesso!");
      }
    } catch (err) {
      console.log("Erro ao deletar:", err);
    }
  };

  return (
    <div className="max-w-screen">
      {tweets.map((tweet, i) => (
        <TweetItem
          tweet={tweet}
          key={tweet.id||i}
          counterComent={comments[tweet.id] || 0}
        />
      ))}

      {!hasMore && tweets.length > 0 && (
        <p className="text-center text-gray-400 py-4">
          Não há mais publicações.
        </p>
      )}
      {!isLoading && page >= 1 && <div ref={loadRef} className="h-10"></div>}

      {isLoading && (
        <div>
          <TweetItemSkeleton />
          <TweetItemSkeleton />
        </div>
      )}
    </div>
  );
};

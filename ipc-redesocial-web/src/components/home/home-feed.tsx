"use client";
import api from "@/services/api";
import { Tweet } from "@/types/tweet";
import { useEffect, useRef, useState } from "react";
import { HomeTweetItem } from "../tweet/home-twwetItem";
import { TweetItemSkeleton } from "../tweet/tweet-skaleton";

export const HomeFeed = () => {
  const [page, setPage] = useState(0);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [coments, setComents] = useState<{ [key: number]: number }>({});
  const [hasMore, setHasMore] = useState(true);
  const loadRef = useRef<HTMLDivElement | null>(null);
  const [showHeaderTop, setShowHeaderTop] = useState(true);
  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 1) {
        setShowHeaderTop(false);
      } else {
        setShowHeaderTop(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.addEventListener("scroll", handleScroll);
    };
  }, [showHeaderTop]);

  const loadFeed = async () => {
    try {
      const response = await api.get(`/feed?page=${page}&perPage=5`, {});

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
      posts.forEach((tweet: Tweet) => loadComents(tweet.id));

      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Erro ao buscar feed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔥 ao trocar de usuário, reseta tudo
  useEffect(() => {
    setTweets([]);
    setPage(0);
    setHasMore(true);
    loadFeed();
  }, []);

  // 🔥 Infinite Scroll
  useEffect(() => {
    if (!loadRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadFeed();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loadRef.current);
    return () => observer.disconnect();
  }, [isLoading, hasMore, page]);

  const loadComents = (tweetId: number) => {
    const comments = api.get(`/tweet/${tweetId}/answers/count`, {});
    comments
      .then((response) => {
        setComents((prev) => ({
          ...prev,
          [tweetId]: response.data.length,
        }));
      })
      .catch((error) => {
        console.error("Erro ao buscar comentários:", error);
      });
  };
  if (isLoading) {
    return (
      <div>
        <TweetItemSkeleton />
      </div>
    );
  }

  if ((tweets && tweets.length === 0) || !tweets) {
    return (
      <div className={`${!showHeaderTop && "mt-10"}`}>
        <p className="text-center text-gray-500 mt-4">
          Nenhuma publicação encontrada.
        </p>
        <TweetItemSkeleton />
      </div>
    );
  }

  return (
    <div className="max-w-screen">
      {tweets &&
        tweets.map((tweet, i) => (
          <HomeTweetItem
            tweet={tweet || i}
            key={tweet.id}
            counterComent={coments[tweet.id] || 0}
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

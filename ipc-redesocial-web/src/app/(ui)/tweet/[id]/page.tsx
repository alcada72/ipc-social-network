"use client";

import { HomeTweetItem } from "@/components/tweet/home-twwetItem";
import { TweetPost } from "@/components/tweet/tweet-post";
import { TweetItemSkeleton } from "@/components/tweet/tweet-skaleton";
import { GeneralHeader } from "@/components/ui/general-header";
import api from "@/services/api";
import { Tweet } from "@/types/tweet";
import { use, useEffect, useRef, useState } from "react";

type Props = {
  params: Promise<{ id: number }>;
};

export default function Page({ params }: Props) {
  const [page, setPage] = useState(0);
  const [tweet, setTweet] = useState<Tweet | null>(null);
  const [coments, setComents] = useState<number>();
  const [tweetAnswers, setTweetAnswers] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);
  const loadRef = useRef<HTMLDivElement | null>(null);

  const { id } = use(params);

  const fetchTweet = async () => {
    try {
      const res = await api.get(`/tweet/${id}`);
      setTweet(res.data.tweet);
    } catch (error) {
      console.error("Erro ao buscar dados do tweet:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRespostas = async () => {
    try {
      const res = await api.get(`/tweet/${id}/answers?page=${page}&perPage=2`);

      const answers = res.data.answers || [];
      
      if (answers.length === 0) {
        setHasMore(false);
        return;
      }

      setTweetAnswers((prev) => [
        ...prev,
        ...answers.filter((p: Tweet) => !prev.some((e) => e.id === p.id)),
      ]);

      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Erro ao buscar dados do tweet:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadComents = () => {
    const comments = api.get(`/tweet/${id}/answers/count`, {});
    comments
      .then((response) => {
        setComents(response.data.length);
        console.log(response.data.length);
      })
      .catch((error) => {
        console.error("Erro ao buscar comentários:", error);
      });
  };

  useEffect(() => {
    fetchRespostas();
  }, []);

  useEffect(() => {
    fetchTweet();
    loadComents();
    fetchRespostas();
  }, [id]);

  // 🔥 Infinite Scroll
  useEffect(() => {
    if (!loadRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          fetchRespostas();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loadRef.current);
    return () => observer.disconnect();
  }, [isLoading, hasMore, page]);

  return (
    <div className="max-w-screen">
      <GeneralHeader>
        <div className="w-full flex flex-col items-center justify-center mr-2.5">
          <span className="text-lg font-semibold m-0">PUBLICAÇÃO DE</span>
          <span className="text-lg font-medium m-0 text-gray-400">
            {tweet?.user.name}
          </span>
        </div>
      </GeneralHeader>

      <div className="border-t border-gray-900">
        {tweet ? (
          <>
            <HomeTweetItem tweet={tweet} counterComent={coments && coments} />
            <div className="border-y border-gray-900">
              <TweetPost id={id?.toString()} set={() => fetchRespostas()} />
            </div>
            {tweetAnswers && tweetAnswers.length > 0 ? (
              tweetAnswers.map((t) => (
                <HomeTweetItem key={t.id} tweet={t} hideComent />
              ))
            ) : (
              <p className="text-center text-gray-500 mt-4">
                Nenhuma resposta para este tweet.
              </p>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 mt-4">
            Tweet não encontrado.
          </p>
        )}
        {!isLoading && <div ref={loadRef} className="h-10"></div>}

        {isLoading && (
          <div>
            <TweetItemSkeleton />
            <TweetItemSkeleton />
          </div>
        )}
      </div>
    </div>
  );
}

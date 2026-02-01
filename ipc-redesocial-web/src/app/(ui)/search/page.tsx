"use client";
import { HomeTweetItem } from "@/components/tweet/home-twwetItem";
import { TweetItemSkeleton } from "@/components/tweet/tweet-skaleton";
import { GeneralHeader } from "@/components/ui/general-header";
import { ListUsers } from "@/components/ui/listUsers";
import { RecomendatioItemSkeleton } from "@/components/ui/recomendation-item";
import { SearchInput } from "@/components/ui/search-input";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { Tweet } from "@/types/tweet";
import { getToken } from "@/utils/auth";
import { faList, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { redirect } from "next/navigation";
import { use, useEffect, useState } from "react";

type Props = {
  searchParams: Promise<{ q: string | undefined }>;
};
export default function Page({ searchParams }: Props) {
  if (!searchParams) redirect("/");
  const { q } = use(searchParams);
  const [tweets, setTweets] = useState<Tweet[] | null>(null);
  const [users, setUsers] = useState([]);
  const [coments, setComents] = useState<{ [key: number]: number }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [abaVisible, setAbaVisible] = useState(true);
  const token = getToken();

  const loadFeed = async () => {
    try {
      const response = await fetch(baseURL + `/search?q=${q}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      const posts = data.tweets;
      const users = data.users;
      // Verifique se é response.data.tweets ou response.data
      setTweets(posts || []);
      setUsers(users || []);
      setTweets(posts || []);
      posts.forEach((post: Tweet) => {
        loadComents(post.id);
      });
    } catch (error) {
      console.error("Erro ao buscar feed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadFeed();
  }, [searchParams, q, tweets, users]);

  const loadComents = (tweetId: number) => {
    const comments = api.get(`/tweet/${tweetId}/answers`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    comments
      .then((response) => {
        setComents((prev) => ({
          ...prev,
          [tweetId]: response.data.answers.length,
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
        <TweetItemSkeleton />
      </div>
    );
  }
  const handleChangeVisible = () => {
    setAbaVisible(!abaVisible);
  };
  return (
    <div>
      <GeneralHeader>
        <SearchInput dafaultValue={q} />
      </GeneralHeader>
      <div className="flex justify-between items-center border-t-1 border-gray-900">
        <div
          onClick={handleChangeVisible}
          className={`flex justify-center items-center cursor-pointer font-bold p-2 w-full  ${
            abaVisible ? `bgcard` : "vbg"
          }`}
        >
          <FontAwesomeIcon icon={faList} className="size-6 text-white" />{" "}
          Publicaçãoes
        </div>
        <div
          onClick={handleChangeVisible}
          className={`flex justify-center items-center cursor-pointer font-bold  p-2 w-full  ${
            !abaVisible ? `bgcard` : "vbg"
          }  border-r-1 border-gray-900`}
        >
          <FontAwesomeIcon icon={faUser} className="size-6 text-white" /> Pessoa
        </div>
      </div>
      {abaVisible ? (
        <div className="border-t-2 border-gray-900">
          {tweets && tweets.length === 0 ? (
            <div>
              <p className="text-center text-gray-500 mt-4">
                Nenhuma publicação encontrada.
              </p>
              <TweetItemSkeleton />
            </div>
          ) : (
            tweets &&
            tweets.map((tweet, i) => (
              <HomeTweetItem
                tweet={tweet}
                key={i}
                counterComent={coments[tweet.id] || 0}
              />
            ))
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 p-6 mt-0  border-t-2 border-gray-900">
          {users.length === 0 ? (
            <div>
              <p className="text-center text-gray-500 mt-4">
                Nenhuma pessoa encontrada.
              </p>
              <RecomendatioItemSkeleton />
            </div>
          ) : (
            users.map((user, i) => <ListUsers key={i} user={user} />)
          )}
        </div>
      )}
    </div>
  );
}

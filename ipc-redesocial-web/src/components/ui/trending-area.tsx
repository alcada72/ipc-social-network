"use client";
import { useEffect, useState } from "react";
import { TrendingItem, TrendingItemSkeleton } from "./trding-item";
import api from "@/services/api"; // ← seu Axios configurado
import { getToken } from "@/utils/auth";

type Trend = {
  hashtag: string;
  counter: number;
};

export const TrendingArea = () => {
  const [trends, setTrends] = useState<Trend[] | null>(null);

  useEffect(() => {
    const token = getToken();
    const fetchTrends = async () => {
      try {
        const res = await api.get("/trending", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTrends(res.data.trends);
      } catch (err) {
        console.error("Erro ao carregar tendências:", err);
      }
    };

    fetchTrends();
  }, []);

  return (
    <div className="bgcard rounded-3xl">
      <h2 className="text-xl p-6">O que está acontecendo</h2>
      <div className="flex flex-col gap-3 p-6 pt-0">
        {trends === null
          ? [1, 2, 3].map((_, i) => <TrendingItemSkeleton key={i} />)
          : trends.map((trend, i) => (
              <TrendingItem
                key={i}
                label={trend.hashtag}
                count={trend.counter}
              />
            ))}
      </div>
    </div>
  );
};

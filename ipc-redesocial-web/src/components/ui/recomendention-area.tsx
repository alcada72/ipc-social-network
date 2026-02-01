"use client";

import api from "@/services/api";
import { getToken } from "@/utils/auth";
import { useEffect, useState } from "react";
import {
  RecomendatioItem,
  RecomendatioItemSkeleton,
} from "./recomendation-item";
type Trend = {
  name: string;
  avatar: string;
  slug: string;
};
type Props = {
  filldColor?: boolean;
  label?: string;
};
export const RecomendetionArea = ({ filldColor, label }: Props) => {
  const [sugestions, setSugestions] = useState<Trend[] | null>(null);

  useEffect(() => {
    const token = getToken();
    const fetchTrends = async () => {
      try {
        const res = await api.get("/suggestions", {});
        setSugestions(res.data.users);
      } catch (err) {
        console.error("Erro ao carregar tendências:", err);
      }
    };

    fetchTrends();
  }, []);
  if ((sugestions && sugestions.length === 0) || !sugestions) {
    return (
      <div className="flex flex-col gap-3 p-6 pt-0">
        <p className="text-center text-gray-500 mt-4">
          Não tem Nenhuma Sugestão
        </p>
        <RecomendatioItemSkeleton />
        <RecomendatioItemSkeleton />
        <RecomendatioItemSkeleton />
      </div>
    );
  }
  return (
    <div className={`${!filldColor && "bgcard"} rounded-3xl`}>
      <h2 className="text-xl p-6">{label ? label : "Quem seguir"}</h2>
      <div className="flex flex-col gap-3 p-6 pt-0">
        {sugestions === null
          ? [1, 2, 3].map((_, i) => <RecomendatioItemSkeleton key={i} />)
          : sugestions.map((sugestion, i) => (
              <RecomendatioItem key={i} users={sugestion} />
            ))}
      </div>
    </div>
  );
};

import api from "@/service/api";
import { colors } from "@/styles/colors";
import { User } from "@/types/user";
import React, { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SugestionsItemSkeleton } from "../ui/sugestionsSkaleton";
import SugestoinsItem from "./SugestoinsItem";

export default function SugestionsArea() {
  const [sugestions, setSugestions] = useState<User[] | null>(null);

  useEffect(() => {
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
      <View className="flex flex-col gap-3 p-6 pt-0">
        <Text className="text-center text-gray-500 mt-4">
          Não tem Nenhuma Sugestão
        </Text>
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
        <SugestionsItemSkeleton />
      </View>
    );
  }
  return (
    <View style={{ flex: 1 }} className="flex flex-col gap-3 pt-0">
      <FlatList
        data={sugestions}
        keyExtractor={(user) => user.slug.toString()}
        renderItem={({ item }) => (
          <SugestoinsItem key={item.slug} users={item} />
        )}
        contentContainerStyle={{
          backgroundColor: colors.text.primary,
          paddingBottom: 0,
          flexGrow: 1,
        }}
      />
    </View>
  );
}

import HomeTweetItem from "@/components/tweet/tweetHomeItem";
import GeneralHeader from "@/components/ui/GeneralHeader";
import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
export default function SearchScreen() {
  const [query, setQuery] = useState("ola");
  const [activeTab, setActiveTab] = useState<"users" | "posts">("users"); // aba ativa
  const [comments, setComments] = useState<{ [key: number]: number }>({});
  const [users, setUsers] = useState<any[]>([]);
  const [posts, setPosts] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(false);

  // Debounce para busca reativa
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (query.trim().length > 0) {
        search(query);
      } else {
        setUsers([]);
        setPosts([]);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  const loadComments = async (tweetId: number) => {
    try {
      const response = await api.get(`/tweet/${tweetId}/answers`);
      setComments((prev) => ({
        ...prev,
        [tweetId]: response.data.answers.length,
      }));
    } catch (error) {
      console.error("Erro ao buscar comentários:", error);
    }
  };
  // Função de busca com Axios
  const search = async (text: string) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/search?q=${text}`);
      const posts = data.tweets || [];
      const users = data.users || [];
      setUsers(users);
      setPosts(posts);
      posts.forEach((post: Tweet) => {
        loadComments(post.id);
      });
    } catch (err) {
      console.error("Erro na busca:", err);
      setUsers([]);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  // Render de usuário
  const renderUser = ({ item }: any) => (
    <View className="flex-row items-center bg-white p-4 mb-2 rounded-lg shadow-sm border border-gray-200">
      <Image
        source={{
          uri: item.avatar && baseURL + item.avatar,
        }}
        className="w-12 h-12 rounded-full mr-4"
      />
      <View className="flex-1">
        <Text className="text-gray-900 font-semibold">{item.name}</Text>
        <Text className="text-gray-500 text-sm">{item.slug}</Text>
      </View>
      <TouchableOpacity className="bg-blue-500 px-3 py-1 rounded-full">
        <Text className="text-white font-semibold">Seguir</Text>
      </TouchableOpacity>
    </View>
  );

  // Render de post
  const renderPost = ({ item }: any) => (
    <HomeTweetItem tweet={item} counterComent={comments[item.id] || 0} />
  );

  // Dados da aba ativa
  const activeData = activeTab === "users" ? users : posts;
  const renderItem = activeTab === "users" ? renderUser : renderPost;

  return (
    <SafeAreaView
      edges={["top", "left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: colors.text.primary,
        width,
        height,
        padding: 0,
        elevation: 0,
      }}
    >
      <View style={{ backgroundColor: colors.text.primary }}>
        {/* Barra de busca */}
        <GeneralHeader>
          <View className="flex-row items-center gap-2">
            <View className="flex-row items-center flex justify-between px-1 flex-1 w-full h-11 bg-gray-400/10 rounded-3xl ">
              <TextInput
                className="px-1 flex-1 w-full h-11 rounded-3xl items-center flex justify-center"
                placeholder="Pesquisar..."
                placeholderTextColor={"#222"}
                value={query}
                onChangeText={setQuery}
                keyboardType="web-search"
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery("")}>
                  <Feather name="x" size={18} color={colors.red[500]} />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity className="p-px bg-gray-400/10 rounded-full flex size-9 items-center justify-center">
              <Feather name="search" size={25} color={colors.blue[500]} />
            </TouchableOpacity>
          </View>
        </GeneralHeader>

        {/* Abas */}
        <View className="flex-row border-b border-gray-300">
          <TouchableOpacity
            className={`flex-1 p-2 ${activeTab === "users" ? "border-b-2 border-blue-500" : ""}`}
            onPress={() => setActiveTab("users")}
          >
            <Text
              className={`text-center ${activeTab === "users" ? "text-blue-500 font-semibold" : "text-gray-500"}`}
            >
              Pessoas
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-2 ${activeTab === "posts" ? "border-b-2 border-blue-500" : ""}`}
            onPress={() => setActiveTab("posts")}
          >
            <Text
              className={`text-center ${activeTab === "posts" ? "text-blue-500 font-semibold" : "text-gray-500"}`}
            >
              Publicações
            </Text>
          </TouchableOpacity>
        </View>

        {/* Loader */}

        {/* Nenhum resultado */}
        {!loading && (activeData?.length ?? 0) === 0 && query.length > 0 && (
          <Text className="text-center mt-6 text-gray-400 text-lg">
            Nenhum {activeTab === "users" ? "usuário" : "post"} encontrado
          </Text>
        )}

        {/* Lista */}
        <FlatList
          data={activeData || []}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          showsHorizontalScrollIndicator={false}
          ListFooterComponent={
            loading ? (
              <ActivityIndicator
                size="small"
                color="#4B5563"
                className="mt-4"
              />
            ) : null
          }
          contentContainerStyle={{ paddingBottom: height * 0.2 - 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

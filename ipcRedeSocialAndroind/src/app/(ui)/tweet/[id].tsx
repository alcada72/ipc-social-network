import HomeTweetItem from "@/components/tweet/tweetHomeItem";
import GeneralHeader from "@/components/ui/GeneralHeader";
import Loading from "@/components/ui/loading";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { Feather, FontAwesome } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
export default function App() {
  const { id } = useLocalSearchParams();
  const [tweet, setTweet] = useState<Tweet | null>(null);
  const [tweetAnswers, setTweetAnswers] = useState<Tweet[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [textField, setTextField] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tweetRes, answersRes] = await Promise.all([
          api.get(`/tweet/${id}`, {}),
          api.get(`/tweet/${id}/answers`, {}),
        ]);

        setTweet(tweetRes.data.tweet);
        setTweetAnswers(answersRes.data.answers || []); // supondo que venha um array de respostas
      } catch (error) {
        console.error("Erro ao buscar dados do tweet:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, isPosting]);

  if (!id) {
    return;
  }
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleComentClick = async () => {
    const content = textField.trim();
    if (!content && !tweet) {
      return;
    }

    setIsPosting(true);

    if (!content) {
      setIsPosting(false);
      return;
    }

    const formData = new FormData();
    formData.append("body", content);
    formData.append("answer", id.toString());
    if (image) {
      formData.append("image", {
        uri: image,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);
    }

    try {
      const res = await api.post(`/tweet`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (!res.data) {
        throw new Error("Erro ao criar post");
      }

      setTextField("");
      setImage(null);
    } catch (err: any) {
      console.error("Erro ao criar post:", err.response?.data || err.message);
    } finally {
      setIsPosting(false);
    }
  };

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.text.primary,
        }}
      >
        <ActivityIndicator size="small" color="#888" />
      </View>
    );
  }

  if (tweet)
    return (
      <KeyboardAvoidingView
        style={{
          flex: 1,
          height: height,
          padding: 0,
          backgroundColor: colors.text.primary,
        }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <SafeAreaView
          edges={["top", "left", "right", "bottom"]}
          style={{ flex: 1, width, height }}
        >
          <GeneralHeader>
            <Text
              numberOfLines={1}
              className="text-xl text-gray-900 font-bold text-center"
            >
              Publicação de
            </Text>
            <Text
              numberOfLines={1}
              className="text-sm text-gray-900 font-normal text-center"
            >
              {tweet?.user.name}
            </Text>
          </GeneralHeader>

          <FlatList
            data={tweetAnswers}
            ListHeaderComponent={
              <HomeTweetItem
                NoRediretOfComents
                tweet={tweet}
                counterComent={tweetAnswers ? tweetAnswers.length : 0}
              />
            }
            ListFooterComponent={
              tweetAnswers?.length === 0 ? (
                <Text className="text-center mt-4 text-gray-900">
                  Nenhum Comentario
                </Text>
              ) : null
            }
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <HomeTweetItem tweet={item} hideComent />}
            contentContainerStyle={styles.list}
          />

          <View className="mb-4">
            <View style={{ flexDirection: "column" }}>
              {image && (
                <View
                  style={{
                    position: "relative",
                    flexDirection: "row",
                    gap: 5,
                    paddingHorizontal: 20,
                  }}
                >
                  <View className="rounded-xl size-44 overflow-hidden relative">
                    <Image
                      source={{ uri: image }}
                      className="size-full"
                      resizeMode="cover"
                    />
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    className="p-1 border-gray-900 border rounded-full flex size-7 items-center justify-center"
                    onPress={() => setImage(null)}
                  >
                    <Feather name="x" size={18} color="#111827" />
                  </TouchableOpacity>
                </View>
              )}
              <View
                style={{
                  flexDirection: "row",
                  padding: 10,
                  paddingBottom: 2,
                  alignItems: textField.length < 10 ? "center" : "flex-end",
                }}
              >
                <View
                  style={{
                    flex: 1,
                    backgroundColor: "#444",
                    borderRadius: 25,
                    paddingHorizontal: 5,
                    paddingBottom: textField.length < 32 ? 0 : 5,
                    flexDirection: "row",
                    alignItems: textField.length < 32 ? "center" : "flex-end",
                    justifyContent: "space-between",
                  }}
                >
                  <TouchableOpacity
                    onPress={pickImage}
                    activeOpacity={0.7}
                    className="flex size-9 items-center justify-center"
                    style={{ marginLeft: 5 }}
                  >
                    <FontAwesome name="image" size={20} color="#ccc" />
                  </TouchableOpacity>
                  <TextInput
                    value={textField}
                    onChangeText={(text) => {
                      setTextField(text);
                    }}
                    autoCorrect
                    multiline
                    numberOfLines={6}
                    placeholder="Escreve uma mensagem..."
                    placeholderTextColor={colors.gray[200]}
                    style={{
                      flex: 1,
                      color: "white",
                      fontSize: 18,
                    }}
                  />
                </View>
                {textField.trim() &&
                  (isPosting ? (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      className="p-1 bg-blue-400 rounded-full flex size-11 items-center justify-center"
                      style={{ marginLeft: 5 }}
                    >
                      <Loading />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      className="p-1 bg-blue-400 rounded-full flex size-11 items-center justify-center"
                      onPress={handleComentClick}
                      style={{ marginLeft: 5 }}
                    >
                      <FontAwesome name="send" size={25} color="#111" />
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
  center: {
    marginTop: 50,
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
    backgroundColor: colors.text.primary,
    paddingBottom: 0,
    flexGrow: 1,
  },
});

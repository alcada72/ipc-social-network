import { useCurrentUser } from "@/hooks/correntUser";
import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { getToken } from "@/utils/auth";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Link, router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ScrollView, TextInput } from "react-native-gesture-handler";
import GeneralHeader from "../ui/GeneralHeader";
import AwaitingModal from "../ui/awaitingModal";
import Button from "../ui/button";

const {  height } = Dimensions.get("window");
export default function TweetCreatPost() {
  const [textField, setTextField] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const currentUser = useCurrentUser();
  const [isPosting, setIsPosting] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePostClick = async () => {
    const content = textField.trim();
    if (!content) {
      Alert.alert("Escreva alguma coisa para postar");
      return;
    }
    setIsPosting(true);

    const token = await getToken();

    if (!content || !token) {
      setIsPosting(false);
      return;
    }

    const formData = new FormData();
    formData.append("body", content);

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
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (!res.data) {
        throw new Error("Erro ao criar post");
      }

      console.log("Post criado com sucesso:", res.data);

      setTextField("");
      setImage(null);
      router.replace("/(tabs)");
    } catch (err: any) {
      console.error("Erro ao criar post:", err.response?.data || err.message);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <>
      <GeneralHeader>
        <View className="flex-row w-fit items-center justify-between">
          <View style={{ flex: 1 }} className="justify-center ">
            <Text className="text-2xl font-medium text-gray-800">
              Criar publicação
            </Text>
          </View>
          <View>
            <TouchableOpacity
              activeOpacity={0.5}
              className="p-2"
              onPress={handlePostClick}
            >
              <Text className="Text-2xl text-blue-800 font-semibold">
                Publicar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </GeneralHeader>
      <ScrollView
        style={{ flex: 1 }}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View
          style={{ flex: 1, height: height * 0.8 }}
          className="flex flex-col gap-4"
        >
          <View className="flex-row gap-3 w-full">
            <Link
              href={`/profile/${currentUser?.slug}/profile`}
              className="size-14 rounded-full overflow-hidden"
            >
              <Image
                source={{ uri: baseURL + currentUser?.avatar }}
                className="size-full rounded-full object-cover"
                resizeMode="cover"
              />
            </Link>
            <Link href={`/profile/${currentUser?.slug}/profile`}>
              <View style={{ flexDirection: "column" }}>
                <Text numberOfLines={1} className="text-2xl text-gray-900">
                  {currentUser?.name}
                </Text>
                <Text numberOfLines={1} className=" text-gray-600">
                  @{currentUser?.slug}
                </Text>
              </View>
            </Link>
          </View>
          <View className="border border-gray-500 w-full h-60 bg-slate-300  rounded-xl items-start">
            <TextInput
              placeholder="Em que estás a pensar?"
              numberOfLines={20}
              value={textField}
              onChangeText={setTextField}
              multiline
              textAlignVertical="top"
              style={{ flex: 1 }}
              className="text-gray-800 text-xl font-medium size-full"
            />
          </View>

          <View>
            {image && (
              <View
                style={{ position: "relative", flexDirection: "row", gap: 2 }}
              >
                <View className="rounded-xl size-52 overflow-hidden relative mb-3">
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
            <TouchableOpacity
              onPress={pickImage}
              className="flex flex-row items-center gap-2"
            >
              <Feather name="image" size={20} color={colors.green[900]} />
              <Text className="text-lg">Fotos/Videos</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="w-full mt-auto">
          <Button label="Publicar" onclick={handlePostClick} />
        </View>
      </ScrollView>
      {isPosting && (
        <AwaitingModal showModal={isPosting} message="Postando..." />
      )}
    </>
  );
}

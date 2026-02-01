import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Feather, FontAwesome } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";
import Loading from "../ui/loading";
type Props = {
  id: string;
};
export default function TweetInputComent({ id }: Props) {
  const [textField, setTextField] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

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
    if (!content) {
      return;
    }
    setIsPosting(true);

    if (!content) {
      setIsPosting(false);
      return;
    }

    const formData = new FormData();
    formData.append("body", content);
    formData.append("answer", id);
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

      console.log("Post criado com sucesso:", res.data);

      setTextField("");
      setImage(null);
    } catch (err: any) {
      console.error("Erro ao criar post:", err.response?.data || err.message);
    } finally {
      setIsPosting(false);
    }
  };

  return (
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
              <Loading/>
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
  );
}

import Loading from "@/components/ui/loading";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
export default function ComposerStory() {
  const [caption, setCaption] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const { params: image } = useLocalSearchParams<{ params: string }>();
  const router = useRouter();

  const handlePostClick = async () => {
    setIsPosting(true);

    const formData = new FormData();
    
    formData.append("caption", caption);

    const imageObject = {
      uri: image,
      name: "photo.jpg",
      type: "image/jpeg",
    };

    if (image) {
      formData.append("image", imageObject as any);
    }

    try {
      const res = await api.postForm(`/story`, formData);

      if (!res.data) {
        throw new Error("Erro ao criar post");
      }

      setCaption("");
      setIsPosting(false);
      router.back();
    } catch (err: any) {
      console.error("Erro ao criar post:", err.response?.data || err.message);
    } finally {
      setIsPosting(false);
      router.back();
    }
  };

  useEffect(() => {
    setCaption("");
    setIsPosting(false);
  }, [image]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, height: height + 59, padding: 0 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : -48}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView
          style={{ flex: 1, position: "relative" }}
          edges={["top", "left", "right", "bottom"]}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: colors.white,
              position: "relative",
            }}
          >
            <View
              style={{
                position: "absolute",
                top: 2,
                width: "95%",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                zIndex: 999,
                gap: 5,
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: colors.gray[200],
                  padding: 5,
                  borderRadius: 9999,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={() => router.back()}
              >
                <Feather name="x" size={25} />
              </TouchableOpacity>
            </View>

            {/* Imagem do story */}
            <Image
              source={{ uri: image }}
              resizeMode="contain"
              style={{ width: width, height: height }}
            />

            <View
              style={{
                position: "absolute",
                top: 50,
                left: 5,

                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                width: "100%",
              }}
            ></View>

            <View
              style={{
                position: "absolute",
                bottom: 1,
                paddingHorizontal: 10,

                left: 0,
                zIndex: 999,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 5,
                width: "100%",
              }}
            >
              <View
                style={{ flex: 1, paddingHorizontal: 5 }}
                className="bg-gray-500 rounded-3xl"
              >
                <TextInput
                  value={caption}
                  onChangeText={(e) => setCaption(e)}
                  style={{ color: colors.white, fontSize: 17 }}
                  numberOfLines={5}
                  placeholderTextColor={"#222"}
                  multiline
                  placeholder="Escreva alguma coisa..."
                />
              </View>
              <TouchableOpacity
                onPress={handlePostClick}
                disabled={isPosting ? true : false}
                style={{
                  backgroundColor: colors.blue[300],
                  padding: 10,
                  borderRadius: 9999,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {isPosting ? (
                  <Loading />
                ) : (
                  <FontAwesome name="send" size={25} color={colors.gray[800]} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

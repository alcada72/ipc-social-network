import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { TweetProfile } from "@/types/tweet";
import { Feather } from "@expo/vector-icons";
import { Video } from "expo-av";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FormateArquivoTypeProfile from "./formatAquivosProfile";

const { width, height } = Dimensions.get("window");

type Props = {
  files: TweetProfile;
};

export default function MediaViewerProfile({ files }: Props) {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const showSeeMore = files.body && files.body.length > 120;
  if (!files.image) {
    return null;
  }
  // Se for string única, transforma em array
  const mediaFiles = (
    Array.isArray(files.image) ? files.image : [files.image]
  ).filter((file): file is string => file !== undefined);

  const openViewer = (index: number) => {
    setCurrentIndex(index);
    setVisible(true);
  };

  const renderFile = ({ item, index }: { item: string; index: number }) => {
    const ext = (item.split(".").pop() || "").toLowerCase();

    if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) {
      return (
        <TouchableOpacity activeOpacity={0.7} onPress={() => openViewer(index)}>
          <FormateArquivoTypeProfile tweet={files} />
        </TouchableOpacity>
      );
    }

    if (["mp4", "mov", "avi"].includes(ext)) {
      return (
        <TouchableOpacity activeOpacity={0.7} onPress={() => openViewer(index)}>
          <FormateArquivoTypeProfile tweet={files} />
        </TouchableOpacity>
      );
    }
    if (["mp3", "wav", "ogg", "flac", "m4a"].includes(ext)) {
      return (
        <TouchableOpacity activeOpacity={0.7}>
          <FormateArquivoTypeProfile tweet={files} />
        </TouchableOpacity>
      );
    }
    if (["pdf", "doc", "docx", "txt", "xlsx", "xls", "csv"].includes(ext)) {
      return (
        <TouchableOpacity activeOpacity={0.7}>
          <FormateArquivoTypeProfile tweet={files} />
        </TouchableOpacity>
      );
    }
    return null;
  };

  return (
    <View>
      {/* Lista de arquivos miniaturas */}
      <FlatList
        horizontal
        data={mediaFiles || []}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderFile}
      />

      <SafeAreaView edges={["top"]}>
        {/* Modal fullscreen */}
        <Modal
          visible={visible}
          transparent={true}
          statusBarTranslucent
          presentationStyle="overFullScreen"
          animationType="fade"
          onRequestClose={() => setVisible(false)}
          style={{ width, height }}
        >
          <View
            style={{
              flex: 1,
              position: "relative",
              backgroundColor: colors.gray[200],
              justifyContent: "center",
              alignItems: "center",
              width,
              height,
            }}
          >
            <View
              className="flex-row items-center justify-between w-screen z-50 left-0 top-[5%] p-2 "
              style={{
                width: "100%",
                position: "absolute",
                top: 20,
                right: 0,
                padding: 10,
              }}
            >
              <View>
                <TouchableOpacity
                  className="w-12 "
                  onPress={() => setVisible(false)}
                >
                  <Feather
                    name="arrow-left"
                    size={30}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center gap-3">
                <TouchableOpacity>
                  <Feather
                    name="share-2"
                    size={25}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Feather
                    name="download"
                    size={25}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {mediaFiles.length > 0 && ["png", "jpg", "jpeg", "gif", "webp"].includes(
              mediaFiles[currentIndex].split(".").pop()!.toLowerCase()
            ) ? (
              <Image
                source={{ uri: baseURL + mediaFiles[currentIndex] }}
                style={{ width, height }}
                resizeMode="contain"
              />
            ) : mediaFiles.length > 0 ? (
              <View
                style={{
                  flex: 1,
                  width,
                  height,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Video
                  source={{ uri: baseURL + mediaFiles[currentIndex] }}
                  style={{ width, height }}
                  useNativeControls
                  isLooping
                />
              </View>
            ) : null}

            <View
              className="w-screen left-0  p-2 bg-black/50 z-50"
              style={{
                width,
                position: "absolute",
                bottom: height * 0.05,
                left: 0,
              }}
            >
              <Text numberOfLines={1} className="text-2xl text-gray-300">
                @{files.userSlug}
              </Text>
              <Text
                onPress={() => setIsExpanded(!isExpanded)}
                className={`text-lg mt-2 text-justify text-white ${
                  !isExpanded && showSeeMore ? "line-clamp-4" : ""
                }`}
              >
                {files.body}
              </Text>

              {showSeeMore && (
                <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
                  <Text className="text-blue-500 text-xs mt-1">
                    {isExpanded ? "Ver menos" : "Ver mais"}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}

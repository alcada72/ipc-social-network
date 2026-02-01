import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { Feather } from "@expo/vector-icons";
import { Video } from "expo-av";
import * as FileSystem from "expo-file-system/legacy";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Share,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormateArquivoType from "./formatAquivos";

const { width, height } = Dimensions.get("window");

type Props = {
  files: Tweet;
};

export default function MediaViewer({ files }: Props) {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDowload, setisDowload] = useState(false);
  const showSeeMore = files.body && files.body.length > 120;
  if (!files.image) {
    return;
  }
  // Se for string única, transforma em array
  const mediaFiles = (
    Array.isArray(files.image) ? files.image : [files.image]
  ).filter((file): file is string => file !== undefined);

  const openViewer = (index: number) => {
    setCurrentIndex(index);
    setVisible(true);
  };
  
  function onDownloadProgress() {}

  async function HandleDowload() {
    setisDowload(true);

    if (!files.image) return;

    try {
      const imagePath = mediaFiles[currentIndex];

      const downloadUrl = baseURL + imagePath;

      const dir = FileSystem.documentDirectory + "download/ipc/";

      const dirInfo = await FileSystem.getInfoAsync(dir);
      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
      }

      const fileName = imagePath.split("/").pop();
      const fileUri = dir + fileName;

      const downloadResumable = FileSystem.createDownloadResumable(
        downloadUrl, // URL REMOTA
        fileUri, // CAMINHO LOCAL
        {},
        onDownloadProgress
      );

      const downloadResponse = await downloadResumable.downloadAsync();

      if (downloadResponse?.uri) {
        console.log("Salvo em:", downloadResponse.uri);
        Alert.alert("Arquivo guardado com sucesso");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro ao baixar o arquivo");
    } finally {
      setisDowload(false);
    }
  }

  async function ShareImage() {
    const imagePath = mediaFiles[currentIndex];
    const downloadUrl = baseURL + imagePath;
    const dir = FileSystem.documentDirectory + imagePath;

    const dirInfo = await FileSystem.getInfoAsync(dir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
    }
    const fileName = imagePath.split("/").pop();
    const fileUri = dir + fileName;
    const downloadResponse = await FileSystem.downloadAsync(
      downloadUrl,
      fileUri
    );

    try {
      if (downloadResponse?.uri) {
        console.log("Partilha:", downloadResponse.uri);
        await Share.share({
          title: files.user.name,
          message: files.body,
          url: downloadResponse.uri,
        });
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro ao compartilhar arquivo");
    }
  }

  const renderFile = ({ item, index }: { item: string; index: number }) => {
    const ext = (item.split(".").pop() || "").toLowerCase();

    if (
      ["png", "jpg", "jpeg", "gif", "webp", "mp4", "mov", "avi"].includes(ext)
    ) {
      return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => openViewer(index)}>
          <FormateArquivoType tweet={files} />
        </TouchableOpacity>
      );
    }

    if (
      [
        "pdf",
        "doc",
        "docx",
        "txt",
        "xlsx",
        "xls",
        "csv",
        "mp3",
        "wav",
        "ogg",
        "flac",
        "m4a",
      ].includes(ext)
    ) {
      return (
        <TouchableOpacity activeOpacity={0.8}>
          <FormateArquivoType tweet={files} />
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

      <SafeAreaView edges={["top", "bottom"]}>
        {/* Modal fullscreen */}
        <Modal
          visible={visible}
          transparent={true}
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
                    name="chevron-left"
                    size={30}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center gap-3">
                <TouchableOpacity onPress={ShareImage}>
                  <Feather
                    name="share-2"
                    size={25}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={HandleDowload}>
                  <Feather
                    name="download"
                    size={25}
                    color={colors.text.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {["png", "jpg", "jpeg", "gif", "webp"].includes(
              files.image.split(".").pop()!.toLowerCase()
            ) ? (
              <Image
                source={{ uri: baseURL + mediaFiles[currentIndex] }}
                style={{ width, height }}
                resizeMode="contain"
              />
            ) : (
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
            )}

            <View
              className="w-screen left-0  p-2 bg-black/50 z-50"
              style={{ position: "absolute", bottom: height * 0.05, left: 0 }}
            >
              <View className="flex-row gap-3 w-full">
                <Link
                  href={`/profile/${files.user.slug}/profile`}
                  className="size-14 rounded-full overflow-hidden"
                >
                  <Image
                    source={{ uri: baseURL + files.user.avatar }}
                    className="size-full rounded-full object-cover"
                    resizeMode="cover"
                  />
                </Link>
                <Link href={`/profile/${files.user.slug}/profile`}>
                  <View style={{ flexDirection: "column" }}>
                    <Text
                      numberOfLines={1}
                      className="text-2xl text-white font-semibold"
                    >
                      {files.user.name}
                    </Text>
                    <Text numberOfLines={1} className=" text-gray-300">
                      @{files.user.slug}
                    </Text>
                  </View>
                </Link>
              </View>
              <Text
                onPress={() => setIsExpanded(!isExpanded)}
                className={`text-xl mt-2 text-justify text-white ${
                  !isExpanded && showSeeMore ? "line-clamp-4" : ""
                }`}
              >
                {files.body}
              </Text>

              {showSeeMore && (
                <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
                  <Text className="text-blue-500 text-lg mt-1">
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

import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Tweet } from "@/types/tweet";
import { Audio, AVPlaybackStatus, Video } from "expo-av";
import React, { useRef, useState } from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Props = { tweet: Tweet };

export default function FormateArquivoType({ tweet }: Props) {
  const [audioPlaying, setAudioPlaying] = useState<Audio.Sound | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const audioRef = useRef<Audio.Sound | null>(null);

  if (!tweet.image) return null;

  const stopAudio = async () => {
    if (audioRef.current) {
      await audioRef.current.stopAsync();
      await audioRef.current.unloadAsync();
      audioRef.current = null;
      setAudioPlaying(null);
      setPlayingIndex(null);
    }
  };

  const playAudio = async (uri: string, index: number) => {
    try {
      if (playingIndex !== null) await stopAudio();
      const { sound } = await Audio.Sound.createAsync({ uri });
      audioRef.current = sound;
      setAudioPlaying(sound);
      setPlayingIndex(index);
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus | null) => {
        if (status && status.isLoaded && status.didJustFinish) stopAudio();
      });
    } catch (err) {
      console.error("Erro ao reproduzir áudio:", err);
      await stopAudio();
    }
  };

  const renderFile = (file: string, index: number) => {
    const ext = (file.split(".").pop() || "").toLowerCase();
    const uri = baseURL + file;

    const imagens = ["png", "jpg", "jpeg", "gif", "webp"];
    const documentos = ["pdf", "doc", "docx", "txt", "xlsx", "xls", "csv"];
    const videos = ["mp4", "mov", "avi", "mkv"];
    const audios = ["mp3", "wav", "ogg", "flac", "m4a"];

    if (imagens.includes(ext)) {
      return (
        <ScrollView
          key={index}
          horizontal
          showsHorizontalScrollIndicator={false}
          className="overflow-hidden rounded-2xl"
        >
          <Image
            source={{ uri }}
            style={styles.media}
            className="w-full rounded-2xl object-cover"
            resizeMode="cover"
          />
        </ScrollView>
      );
    }

    if (documentos.includes(ext)) {
      return (
        <View
          key={index}
          className="p-2 border border-gray-300 rounded-2xl bg-gray-50"
        >
          <TouchableOpacity onPress={() => Linking.openURL(uri)}>
            <Text className="text-blue-500 font-semibold">Abrir documento</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (videos.includes(ext)) {
      return (
        <View key={index} className="w-full rounded-2xl ">
          <Video
            source={{ uri }}
            style={styles.media}
            useNativeControls
            className="w-full rounded-2xl"
          />
        </View>
      );
    }

    if (audios.includes(ext)) {
      const isPlaying = playingIndex === index;
      return (
        <View key={index}>
          <TouchableOpacity
            onPress={() => (isPlaying ? stopAudio() : playAudio(uri, index))}
            className="bg-gray-200 p-3 rounded-lg"
          >
            <Text className="text-gray-700 text-center font-semibold">
              {isPlaying ? "Pausar áudio" : "Reproduzir áudio"}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return null;
  };

  const files = Array.isArray(tweet.image) ? tweet.image : [tweet.image];
  return <View>{files.map((file, i) => renderFile(file, i))}</View>;
}

const styles = StyleSheet.create({
  media: {
    width: 320,
    height: 250,
    objectFit: "cover",
    borderRadius: 12,
    backgroundColor: colors.cardBackground,
  },
});

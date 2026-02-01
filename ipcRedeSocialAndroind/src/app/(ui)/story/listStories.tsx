import GeneralHeader from "@/components/ui/GeneralHeader";
import api from "@/service/api";
import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { StoryList, StoryMe } from "@/types/story";
import { formatRelativeTime } from "@/utils/format-ralative";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width } = Dimensions.get("window");
export default function ListMyStories() {
  const [stories, setStories] = useState<StoryList>([]);
  const [delMessage, setdelmessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMyStories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/stories/me");
      setStories(res.data || []);
    } catch (err) {
      console.log("Erro ao carregar stories:", err);
    } finally {
      setLoading(false);
      if (!loading && stories.length === 0) {
        router.back();
      }
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      selectionLimit: 1,
      allowsEditing: true,
      base64: true,
      quality: 1,
    });

    if (!result.canceled) {
      setTimeout(() => {
        router.push({
          pathname: "/(ui)/story/[params]/composer",
          params: { params: result.assets[0].uri },
        });
      }, 0);
    }
  };

  useEffect(() => {
    fetchMyStories();
  }, []);

  const handledeletestory = async (id: string) => {
    try {
      const res = await api.delete(`/story/${id}`, {});
      if (res.status === 200) {
        fetchMyStories();
        setdelmessage(res.data.success);
        setTimeout(() => {
          setdelmessage("");
        }, 2000);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const renderItem = (index: string, item: StoryMe) => (
    <TouchableOpacity
      style={{
        flex: 1,
        width,
        padding: 10,
        borderRadius: 12,
        overflow: "hidden",
        flexDirection: "row",
        alignItems: "center",
        position: "relative",
      }}
      onPress={() =>
        router.push({
          pathname: "/(ui)/story/StoryMeView",
          params: { index },
        })
      }
      onLongPress={() => {
        Vibration.vibrate(100);
        Alert.alert(
          "Eliminar Estado",
          "Deseja realmente Deletar este estado?",
          [
            { text: "Não", style: "cancel" },
            {
              text: "Sim, desejo",
              style: "destructive",
              onPress: () => handledeletestory(item.id),
            },
          ]
        );
      }}
    >
      <Image
        source={{ uri: baseURL + item.image }}
        style={{ width: 60, height: 60, borderRadius: 9999 }}
        resizeMode="cover"
      />

      <View style={{ padding: 10, overflow: "hidden" }}>
        {item.caption && (
          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={{
              fontSize: 18,
              fontWeight: "800",
              color: colors.gray[600],
              overflow: "hidden",
            }}
          >
            {item.viewstories.length} Visualização
          </Text>
        )}
        <Text
          allowFontScaling={false}
          style={{
            fontSize: 14,
            fontWeight: "800",
            color: colors.gray[600],
            marginTop: 4,
          }}
        >
          {formatRelativeTime(item.createdAt)}
        </Text>
        {item.viewstories.length > 0 && (
          <Text allowFontScaling={false}>
            {item.viewstories.length}
            {item.viewstories.length === 1
              ? "Visualização"
              : "Visuaçizações"}{" "}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      edges={["bottom", "top", "left", "right"]}
      style={{ flex: 1, backgroundColor: colors.white, position: "relative" }}
    >
      <GeneralHeader>
        <View>
          <Text
            style={{
              color: "#222",
              fontSize: 22,
              fontWeight: "700",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            O Meu Estado
          </Text>
        </View>
      </GeneralHeader>

      {loading && (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={colors.blue[400]} />
        </View>
      )}

      {!loading && stories.length === 0 && (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ fontSize: 16, color: colors.gray[600] }}>
            Você ainda não publicou nenhum story.
          </Text>
        </View>
      )}
      {delMessage && (
        <Text
          style={{
            fontSize: 16,
            color: colors.green[900],
            textAlign: "center",
          }}
        >
          {delMessage}
        </Text>
      )}
      {!loading && stories.length > 0 && (
        <FlatList
          data={stories}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => renderItem(index.toString(), item)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.seperator} />}
        />
      )}

      <TouchableOpacity
        onPress={pickImage}
        style={{
          backgroundColor: colors.primary,
          position: "absolute",
          bottom: 90,
          right: 10,
          borderRadius: 10,
        }}
        className="flex flex-row gap-2 p-2 justify-center items-center"
      >
        <Feather name="plus" size={36} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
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
    backgroundColor: colors.slate[200],
    marginTop: 10,
    paddingVertical: 2,
    marginHorizontal: 12,
    borderRadius: 16,
  },
  seperator: {
    flex: 1,
    height: 0.3,
    backgroundColor: colors.inputBackground,
    marginLeft: 78,
  },
});

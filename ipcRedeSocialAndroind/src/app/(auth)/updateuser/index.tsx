import AwaitingModal from "@/components/ui/awaitingModal";
import Button from "@/components/ui/button";
import api from "@/service/api";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function EditProfileScreen() {
  const router = useRouter();

  const [previewCover, setPreviewCover] = useState<string | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);

  const [formDataCover, setFormDataCover] = useState<FormData | null>(null);
  const [formDataAvatar, setFormDataAvatar] = useState<FormData | null>(null);

  const [loading, setLoading] = useState(false);

  // ---------- PICK IMAGE (COVER) ----------
  const pickCover = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    setPreviewCover(uri);

    const fd = new FormData();
    fd.append("cover", {
      uri,
      type: "image/jpeg",
      name: "cover.jpg",
    } as any);

    setFormDataCover(fd);
  };

  // ---------- PICK IMAGE (AVATAR) ----------
  const pickAvatar = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    setPreviewAvatar(uri);

    const fd = new FormData();
    fd.append("avatar", {
      uri,
      type: "image/jpeg",
      name: "avatar.jpg",
    } as any);

    setFormDataAvatar(fd);
  };

  // ---------- SUBMIT ----------
  const handleSubmit = async () => {
    try {
      setLoading(true);

      const requests = [];

      if (formDataAvatar) {
        requests.push(api.putForm("/user/avatar", formDataAvatar));
      }

      if (formDataCover) {
        requests.push(api.putForm("/user/cover", formDataCover));
      }

      await Promise.all(requests);

      alert("Atualizado com sucesso!");
      router.replace("/(tabs)");
    } catch (err) {
      console.log(err);
      alert("Erro ao atualizar!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* COVER */}
      <View style={styles.coverContainer}>
        <Image
          source={{
            uri: previewCover ?? "https://via.placeholder.com/800x300",
          }}
          style={styles.cover}
        />

        <TouchableOpacity style={styles.cameraBtnCover} onPress={pickCover}>
          <Feather name="camera" size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* AVATAR */}
      <View style={styles.avatarWrapper}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: previewAvatar ?? "https://via.placeholder.com/300" }}
            style={styles.avatar}
          />

          <TouchableOpacity style={styles.cameraBtnAvatar} onPress={pickAvatar}>
            <Feather name="camera" size={45} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SAVE BUTTON */}
      <View style={{ marginTop: 30, width: "70%" }}>
        <Button
          label={loading ? "Salvando..." : "Salvar alterações"}
          disabled={loading || (!formDataAvatar && !formDataCover)}
          onclick={handleSubmit}
        />
      </View>

      {loading && <AwaitingModal showModal={loading} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },

  // Cover
  coverContainer: {
    width: "100%",
    height: 220,
    backgroundColor: "#444",
  },
  cover: {
    width: "100%",
    height: "100%",
  },
  cameraBtnCover: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#0006",
    padding: 10,
    borderRadius: 50,
  },

  // Avatar
  avatarWrapper: {
    marginTop: -80,
    alignItems: "center",
  },
  avatarContainer: {
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: "#222",
    overflow: "hidden",
    position: "relative",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  cameraBtnAvatar: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#0004",
    justifyContent: "center",
    alignItems: "center",
  },
});

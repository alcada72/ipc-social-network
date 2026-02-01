import AwaitingModal from "@/components/ui/awaitingModal";
import Button from "@/components/ui/button";
import GeneralHeader from "@/components/ui/GeneralHeader";
import Input from "@/components/ui/Input";
import Loading from "@/components/ui/loading";
import api from "@/service/api";
import { colors } from "@/styles/colors";
import { User } from "@/types/user";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const { slug } = useLocalSearchParams();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setNome] = useState("");
  const [bio, setBio] = useState("");
  const [link, setLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const hadleSubimit = async () => {
    setIsLoading(true);
    try {
      const res = await api.put("/user", {
        name,
        bio:bio||"",
        link:link||"",
      });
      console.log(" perfil:",res.data);
      if (res.status === 200) {
        Alert.alert("Informações alteradas com sucesso");
        await new Promise((resolve) => setTimeout(resolve, 1000));
        router.back();
      }
    } catch (error) {
      console.log("erro " + error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    
    if (!slug) return;

    const loadProfile = async () => {
      try {
        const response = await api.get(`/user/${slug}`);
        setProfile(response.data.user);
        setNome(response.data.user.name)
        setBio(response.data.user.bio)
        setLink(response.data.user.link)
      } catch (err) {
        console.log("Erro ao carregar perfil:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [slug]);

  if (loading) return <Loading />;
  if (!profile) return null;

  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        flex: 1,
        backgroundColor: colors.text.primary,
        width: "100%",
        height: "100%",
        padding: 0,
        elevation: 0,
      }}
    >
      <GeneralHeader>
        <View className="flex-1 w-full items-center justify-center">
          <Text className="text-2xl font-medium" numberOfLines={1}>
            Editar Perfil
          </Text>
          <Text className="text-gray-700" numberOfLines={1}>
            @{profile.slug}
          </Text>
        </View>
      </GeneralHeader>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        style={{ padding: 20 }}
      >
        <View className="flex-1 h-full w-full items-center justify-center gap-5 mt-7">
          <Input
            placeholder={`Nome atual ${profile.name}`}
            value={name}
            onChangeText={setNome}
          />
          <Input
            placeholder={`Link atual ${profile.link}`}
            value={link}
            onChangeText={setLink}
          />
          <View className="border border-blue-500 w-full h-52   rounded-xl items-start">
            <TextInput
              placeholder="Ecreva a sua bibliografia aqui"
              numberOfLines={20}
              value={bio}
              onChangeText={setBio}
              multiline
              textAlignVertical="top"
              style={{ flex: 1 }}
              className="text-gray-800 text-xl font-medium size-full"
            />
          </View>
          <Button
            onclick={hadleSubimit}
            label={isLoading ? "Guardando.." : "Guardar Alterações"}
          />

          {isLoading && <AwaitingModal showModal={isLoading} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

import api from "@/service/api";
import { deleteToken, getToken, saveAuth } from "@/utils/auth";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import Input from "../ui/Input";
import AwaitingModal from "../ui/awaitingModal";
import Button from "../ui/button";

export default function SigninForm() {
  const [email, setemail] = useState("");
  const [pass, setPass] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const hadleSubimit = async () => {
    setIsLoading(true);
    try {
      const res = await api.post("/auth/signin", {
        email: email,
        password: pass,
      });
      saveAuth(res.data.token, res.data.user.slug);
      router.replace("/(tabs)");
    } catch (error) {
      console.log("erro " + error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    (async () => {
      const token = await getToken();
      try {
        if (token) {
          await deleteToken();
        }
      } catch (err) {
        console.warn("Erro ao deletar tpkens:", err);
      }
    })();
  }, []);
  return (
    <View className="flex-1 h-full w-full items-center justify-center gap-5 mt-7">
      <Input placeholder="Email" value={email} keyboardType="email-address" onChangeText={setemail} />
      <Input
        placeholder="Palavra passe"
        value={pass}
        onChangeText={setPass}
        password
      />
      <View className="w-full pl-4 hidden">
        <Text allowFontScaling={false}>Esqueci a minha senha</Text>
      </View>

      <Button
        onclick={hadleSubimit}
        label={isLoading ? "Entrando.." : "Entrar"}
      />

      <Text
        allowFontScaling={false}
        className="text-gray-600 text-lg mt-14 w-full text-center"
      >
        Ainda não tenho conta{" "}
        <Text
          allowFontScaling={false}
          className="text-blue-800 text-lg"
          onPress={() => router.replace("/(auth)/signup")}
        >
          Criar conta
        </Text>
      </Text>
      {isLoading && <AwaitingModal showModal={isLoading} />}
    </View>
  );
}

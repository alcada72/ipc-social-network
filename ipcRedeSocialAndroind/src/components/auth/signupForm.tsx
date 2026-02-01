import api from "@/service/api";
import { saveAuth } from "@/utils/auth";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, View } from "react-native";
import Input from "../ui/Input";
import AwaitingModal from "../ui/awaitingModal";
import Button from "../ui/button";

export default function SignupForm() {
  const [email, setemail] = useState("");
  const [pass, setPass] = useState("");
  const [nome, setNome] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const hadleSubimit = async () => {
    setIsLoading(true);
    try {
      const res = await api.post("/auth/signup", {
        email: email,
        password: pass,
        name:nome
      });
      saveAuth(res.data.token, res.data.user.slug);
      router.replace("/(auth)/updateuser");
    } catch (error) {
      console.log("erro " + error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <View className="flex-1 h-full w-full items-center justify-center gap-5 mt-7">
      <Input placeholder="Nome" value={nome} onChangeText={(n) => setNome(n)} />
      <Input placeholder="Email" keyboardType="email-address" value={email} onChangeText={(e) => setemail(e)} />
      <Input
        placeholder="Palavra passe"
        value={pass}
        onChangeText={(p) => setPass(p)}
        password
      />
      <Button onclick={hadleSubimit} label="Criar Conta" />

      <Text allowFontScaling={false} className="text-gray-600 text-lg mt-14 gap-2">
        Já tenho uma conta{" "}
        <Text
        allowFontScaling={false}
          className="text-blue-800 text-lg"
          onPress={() => router.replace("/(auth)/signin")}
        >
          Entar na conta
        </Text>
      </Text>
      {isLoading && <AwaitingModal showModal={isLoading} />}
    </View>
  );
}

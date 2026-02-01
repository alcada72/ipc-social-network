"use client";
import api from "@/services/api";
import { saveAuth } from "@/utils/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AwaitingModal } from "../ui/awaitingModal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export const SignupForm = () => {
  const router = useRouter();

  const [nameField, setNameField] = useState("");
  const [emailField, setEmailField] = useState("");
  const [passwordField, setPasswordField] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEnterButton = async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await api.post("/auth/signup", {
        name: nameField,
        email: emailField,
        password: passwordField,
      });

      if (response.data.error) {
        return setErrorMessage(
          response.data.error ||
          "Falha ao entrar. Verifique suas credenciais e tente novamente."
        );
      } else {
        setErrorMessage("Conta criada com sucesso!");
      }

      saveAuth(response.data.token, response.data.user.slug);
      router.replace("/personalizar/avatar");
    } catch (error: any) {
      const err = error?.response?.data?.error;

      let message =
        "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.";

      if (typeof err === "string") {
        message = err;
      } else if (typeof err === "object" && err !== null) {
        message = Object.values(err).join(" ");
      }

      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Input
        value={nameField}
        onChange={(texto) => setNameField(texto)}
        placeholder="Digite o seu nome..."
      />
      <Input
        value={emailField}
        onChange={(texto) => setEmailField(texto)}
        placeholder="Digite seu email..."
      />

      <Input
        value={passwordField}
        onChange={(texto) => setPasswordField(texto)}
        placeholder="Digite sua senha..."
        password
      />
      <Button onClick={handleEnterButton} size={1} label={"Criar conta"} />
      {loading && (
        <AwaitingModal message="Entrando na sua conta, por favor aguarde..." />
      )}

      {errorMessage && (
        <AwaitingModal
          message={errorMessage}
          mostraractions
          closeAction={() => setErrorMessage(null)}
        />
      )}
    </>
  );
};

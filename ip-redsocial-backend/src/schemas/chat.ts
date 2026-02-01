import z from "zod";

export const chatSchema = z.object({
  userSlugs: z
    .array(
      z
        .string({ message: "Preencha o nome do chat" })
        .min(2, "Slug deve ter no mínimo 2 caracteres")
    )
    .min(1, "Informe pelo menos um usuário"),
  name: z
    .string({ message: "Preencha o nome do chat" })
    .min(2, "O nome deve ter no mínimo 2 caracteres"),
});

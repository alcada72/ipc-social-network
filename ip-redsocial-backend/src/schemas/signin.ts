import { z } from "zod";

export const signinSchema = z.object({
  email: z.string({ message: "E-mai é obrigatório" }).email("E-mai invalido"),
  password: z
    .string({ message: "Senha é obrigatório" })
    .min(4, "No minimo 4 carteres"),
});

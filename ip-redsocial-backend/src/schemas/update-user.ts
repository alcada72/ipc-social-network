import { z } from "zod";

export const upDateUserSchema = z.object({
  name: z.string().min(2, "No minimo 2 carteres").optional(),
  bio: z.string().optional(),
  link: z.string().url("Precisa ser uma url valida!").optional(),
  email: z.string({ message: "E-mai é obrigatório" }).email("E-mai invalido").optional(),
});

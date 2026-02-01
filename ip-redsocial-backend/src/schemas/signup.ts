import { z } from "zod";

export const signupSchema = z.object({
  name: z.string({message:"Nome é obrigatório"}).min(2,"No minimo 2 carteres"),
  email: z.string({message:"E-mai é obrigatório"}).email("E-mai invalido"),
  password: z.string({message:"Senha é obrigatório"}).min(4,"No minimo 4 carteres"),
});

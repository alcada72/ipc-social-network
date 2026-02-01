import z from "zod";

export const searchSchema = z.object({
  q: z.string({ message: "prença a busca" }).min(3, "Minimo de caracteres"),
  page: z.coerce.number().min(0).optional(),
  perPage:z.coerce.number().min(0).optional(),
});

import z from "zod";

export const storySchema = z.object({
  caption: z.string().optional(),
});

import { Response } from "express";
import { feedSchema } from "../schemas/feed";
import { getUserSuggestions } from "../services/user";
import { extendedRequest } from "../types/extended-types";

export const getSuggestions = async (req: extendedRequest, res: Response) => {
  const safeData = feedSchema.safeParse(req.query);
  if (!safeData.success) {
    res.json({
      error: safeData.error.flatten().fieldErrors,
    });
    return;
  }

  let perPage = safeData.data.perPage ?? 4;

  const suggestions = await getUserSuggestions(req.userSlug as string, perPage);

  res.json({ users: suggestions });
};

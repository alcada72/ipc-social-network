import { Response } from "express";
import { searchSchema } from "../schemas/search";
import { findTweetsByBody } from "../services/tweet";
import { findUsersByQuery } from "../services/user";
import { extendedRequest } from "../types/extended-types";

export const searchTweets = async (req: extendedRequest, res: Response) => {
  const safeData = searchSchema.safeParse(req.query);
  if (!safeData.success) {
    res.json({
      error: safeData.error.flatten().fieldErrors,
    });
    return;
  }

  let perPage = safeData.data.perPage ?? 10;
  let currentPage = safeData.data.page ?? 0;

  const tweets = await findTweetsByBody(safeData.data.q, currentPage, perPage);
  const users = await findUsersByQuery(safeData.data.q, currentPage, perPage);

  res.json({ tweets, users, page: currentPage });
};

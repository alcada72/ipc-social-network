import { Response } from "express";
import { feedSchema } from "../schemas/feed";
import { findStoryFeed } from "../services/story";
import { findTweetFeed } from "../services/tweet";
import { getFollowing } from "../services/user";
import { extendedRequest } from "../types/extended-types";

export const getFeed = async (req: extendedRequest, res: Response) => {
  const safeData = feedSchema.safeParse(req.query);
  if (!safeData.success) {
    res.json({
      error: safeData.error.flatten().fieldErrors,
    });
    return;
  }

  let perPage = safeData.data.perPage ?? 10;
  let currentPage = safeData.data.page ?? 0;

  const following = await getFollowing(req.userSlug as string);
  const tweets = await findTweetFeed(following, currentPage, perPage);

  res.json({ tweets, page: currentPage });
};

export const getFollowingStory = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string
  const safeData = feedSchema.safeParse(req.query);
  if (!safeData.success) {
    res.json({
      error: safeData.error.flatten().fieldErrors,
    });
    return;
  }
  let perPage = safeData.data.perPage ?? 10;
  let currentPage = safeData.data.page ?? 0;
  const following = await getFollowing(slug as string);
  const stories = await findStoryFeed(following, currentPage, perPage);
  res.json({ stories, page: currentPage });
}
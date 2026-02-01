import { Response } from "express";
import { addTweetSchema } from "../schemas/add-tweet";
import { feedSchema } from "../schemas/feed";
import { createNotification } from "../services/notification";
import { addHashtag } from "../services/trend";
import {
  checkIfTweetIsLikedByUser,
  createTweet,
  darLike,
  deleteAllTweetsByUser,
  deleteTweetsUser,
  findAllTweets,
  findAnswersFromTweet,
  findAnswersFromTweetCount,
  findTweet,
  tirarLike,
} from "../services/tweet";
import { getFollowers } from "../services/user";
import { extendedRequest } from "../types/extended-types";
import { getPublicFormattedUrl } from "../utils/url";

export const addTweet = async (req: extendedRequest, res: Response) => {
  try {
    const safeData = addTweetSchema.safeParse(req.body);

    if (!safeData.success) {
      res.status(400).json({ error: safeData.error.flatten().fieldErrors });
      return;
    }

    if (safeData.data.answer) {
      const originalTweet = await findTweet(parseInt(safeData.data.answer));
      if (!originalTweet) {
        res.status(404).json({ error: "Tweet original inexistente" });
        return;
      }
    }

    const imageUrl = getPublicFormattedUrl(req.file?.path as string);

    const newTweet = await createTweet(
      req.userSlug as string,
      safeData.data.body,
      safeData.data.answer ? parseInt(safeData.data.answer) : 0,
      imageUrl
    );

    const hashtags = safeData.data.body.match(/#[a-zA-Z0-9_]+/g);
    if (hashtags) {
      for (const hashtag of hashtags) {
        await addHashtag(hashtag);
      }
    }

    const followers = await getFollowers(req.userSlug as string);

    for (let follower of followers) {
      if (newTweet.answerOf === 0) {
        await createNotification(
          follower,
          req.userSlug as string,
          "tweet",
          newTweet.id
        );
      } else {

        const tweet = await findTweet(newTweet.answerOf);
        if (tweet?.userSlug !== req.userSlug as string) {
          await createNotification(
            tweet?.userSlug as string,
            req.userSlug as string,
            "comment",
            newTweet.answerOf
          );
        }

      }
    }

    res.status(201).json({ tweet: newTweet });
  } catch (error) {
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};

export const getAllTweets = async (req: extendedRequest, res: Response) => {
  try {
    const tweets = await findAllTweets();
    res.json({ tweets });
  } catch (error) {
    console.error("Erro ao buscar tweets:", error);
    res.status(500).json({ error: "Erro ao buscar tweets" });
  }
};

export const getTweet = async (req: extendedRequest, res: Response) => {
  const { id } = req.params;

  const tweet = await findTweet(parseInt(id));
  if (!tweet) {
    res.json({ error: "Tweet inesistente" });
    return;
  }
  res.json({ tweet });
};

export const getAnswers = async (req: extendedRequest, res: Response) => {
  const safeData = feedSchema.safeParse(req.query);
  if (!safeData.success) {
    res.json({
      error: safeData.error.flatten().fieldErrors,
    });
    return;
  }
  const { id } = req.params;
  let perPage = safeData.data.perPage ?? 2;
  let currentPage = safeData.data.page ?? 0;
  const answers = await findAnswersFromTweet(parseInt(id), currentPage,
    perPage);
  res.json({ answers });
};

export const getAnswersCountComents = async (req: extendedRequest, res: Response) => {
  const { id } = req.params;
  const answers = await findAnswersFromTweetCount(parseInt(id));
  res.json(answers);
};

export const likeToggle = async (req: extendedRequest, res: Response) => {
  const { id } = req.params;
  const liked = await checkIfTweetIsLikedByUser(
    req.userSlug as string,
    parseInt(id)
  );

  if (liked) {
    //tirar like se já haver
    await tirarLike(req.userSlug as string, parseInt(id));
  } else {
    //dar like se não haver
    await darLike(req.userSlug as string, parseInt(id));
  }

  res.json({ liked });
};

export const deleteTweet = async (req: extendedRequest, res: Response) => {
  const tweetId = parseInt(req.params.id);
  const userSlug = req.userSlug as string;

  if (isNaN(tweetId)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  const result = await deleteTweetsUser(userSlug, tweetId);
  if (result.status !== 200) {
    res.status(result.status).json(result.json);
    return;
  }
  // Se a exclusão for bem-sucedida, retorna o status e a mensagem de sucesso
  res.status(result.status).json(result.json);
};

export const deleteAllUserTweets = async (
  req: extendedRequest,
  res: Response
) => {
  const tweetId = parseInt(req.params.id);
  const userSlug = req.userSlug as string;

  const result = await deleteAllTweetsByUser(userSlug);

  if (result.status !== 200) {
    res.status(result.status).json(result.json);
    return;
  }
  // Se a exclusão for bem-sucedida, retorna o status e a mensagem de sucesso
  res.status(result.status).json(result.json);
};

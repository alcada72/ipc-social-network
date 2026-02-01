import { deleteImageFromCloudinary } from "../utils/cloudinary";
import { prisma } from "../utils/prisma";
import { getPublicURL } from "../utils/url";
import { createNotification } from "./notification";

export const findTweet = async (id: number) => {
  const tweet = await prisma.tweet.findFirst({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: {
      id,
    },
  });

  if (tweet) {
    tweet.user.avatar = getPublicURL(tweet.user.avatar);
    return tweet;
  }

  return null;
};

export const findAllTweets = async () => {
  const tweets = await prisma.tweet.findMany({
    include: {
      user: { select: { name: true, avatar: true, slug: true } },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: {
      answerOf: 0,
    },
  });

  const shuffled = tweets.sort(() => 0.5 - Math.random());

  for (let tweetIndex in shuffled) {
    tweets[tweetIndex].user.avatar = getPublicURL(
      tweets[tweetIndex].user.avatar
    );
  }

  return shuffled;
};

export const createTweet = async (
  slug: string,
  body: string,
  answer?: number,
  image?: string
) => {
  const newTweet = await prisma.tweet.create({
    data: {
      body,
      userSlug: slug,
      answerOf: answer ?? 0,
      image: image,
    },
  });

  return newTweet;
};

export const findAnswersFromTweet = async (id: number,
  curretPage: number,
  perPage: number) => {
  const tweets = await prisma.tweet.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: { answerOf: id },
    orderBy: { createdAT: "desc" },
    skip: curretPage * perPage,
    take: perPage,
  });

  for (let tweetIndex in tweets) {
    tweets[tweetIndex].user.avatar = getPublicURL(
      tweets[tweetIndex].user.avatar
    );
  }

  return tweets;
};
export const findAnswersFromTweetCount = async (id: number,) => {
  const tweets = await prisma.tweet.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: { answerOf: id },
    orderBy: { createdAT: "desc" },
  });

  for (let tweetIndex in tweets) {
    tweets[tweetIndex].user.avatar = getPublicURL(
      tweets[tweetIndex].user.avatar
    );
  }

  return tweets;
};

export const checkIfTweetIsLikedByUser = async (slug: string, id: number) => {
  const isLiked = await prisma.tweetlike.findFirst({
    where: {
      userSlug: slug,
      tweetId: id,
    },
  });

  return isLiked ? true : false;
};

export const tirarLike = async (slug: string, id: number) => {
  await prisma.tweetlike.deleteMany({
    where: {
      userSlug: slug,
      tweetId: id,
    },
  });
};

export const darLike = async (slug: string, id: number) => {
  const tweetId = await findTweet(id);
  if (!tweetId) return;
  await prisma.tweetlike.create({
    data: {
      userSlug: slug,
      tweetId: tweetId.id,
    },
  });

  if (tweetId.userSlug !== slug) {
    await createNotification(tweetId.userSlug as string, slug, "like", tweetId.id);
  }
};

export const findTweetsByUser = async (
  slug: string,
  curretPage: number,
  perPage: number
) => {
  const tweets = await prisma.tweet.findMany({
    include: {
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: {
      userSlug: slug,
      answerOf: 0,
    },
    orderBy: { createdAT: "desc" },
    skip: curretPage * perPage,
    take: perPage,
  });

  return tweets;
};

export const findTweetFeed = async (
  following: string[],
  curretPage: number,
  perPage: number
) => {
  const tweets = await prisma.tweet.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: {
      userSlug: { in: following },
      answerOf: 0,
    },
    orderBy: { createdAT: "desc" },
    skip: curretPage * perPage,
    take: perPage,
  });

  for (let tweetIndex in tweets) {
    tweets[tweetIndex].user.avatar = getPublicURL(
      tweets[tweetIndex].user.avatar
    );
  }

  return tweets;
};
export const findTweetsByBody = async (
  bodyContains: string,
  curretPage: number,
  perPage: number
) => {
  const tweets = await prisma.tweet.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      likes: {
        select: {
          userSlug: true,
        },
      },
    },
    where: {
      body: {
        contains: bodyContains,
        mode: "insensitive",
      },
      answerOf: 0,
    },
    orderBy: { createdAT: "desc" },
    skip: curretPage * perPage,
    take: perPage,
  });

  for (let tweetIndex in tweets) {
    tweets[tweetIndex].user.avatar = getPublicURL(
      tweets[tweetIndex].user.avatar
    );
  }

  return tweets;
};

export const deleteTweetsUser = async (userSlug: string, tweetId: number) => {
  const tweet = await prisma.tweet.findUnique({
    where: { id: tweetId },
  });

  if (!tweet) {
    return { status: 404, json: { error: "Tweet não encontrado" } };
  }

  if (tweet.userSlug !== userSlug) {
    return {
      status: 403,
      json: { error: "Não autorizado a excluir este tweet" },
    };
  }

  try {
    // 1. Deleta likes
    await prisma.tweetlike.deleteMany({
      where: { tweetId },
    });

    // 2. Deleta respostas (tweets que respondem a este)
    await prisma.tweet.deleteMany({
      where: { answerOf: tweetId },
    });

    // 3. Deleta imagem se houver
    if (tweet.image) {
      await deleteImageFromCloudinary(tweet.image);
    }

    // 4. Deleta o tweet principal
    await prisma.tweet.delete({
      where: { id: tweetId },
    });

    return {
      status: 200,
      json: { success: true, message: `Tweet ${tweetId} excluído com sucesso` },
    };
  } catch (err) {
    console.error("Erro ao excluir tweet:", err);
    return {
      status: 500,
      json: { error: "Erro interno ao excluir o tweet" },
    };
  }
};

export const deleteAllTweetsByUser = async (userSlug: string) => {
  const tweets = await prisma.tweet.findMany({
    where: { userSlug },
  });
  if (!tweets || tweets.length === 0) {
    return {
      status: 404,
      json: { error: "Nenhum tweet encontrado para este usuário" },
    };
  }

  for (const tweet of tweets) {
    await deleteTweetsUser(userSlug, tweet.id);
  }

  return {
    status: 200,
    json: { success: true, message: "Todos os tweets excluídos com sucesso" },
  };
};

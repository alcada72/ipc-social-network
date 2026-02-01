import { Response } from "express";
import { upDateUserSchema } from "../schemas/update-user";
import { userTweetsSchema } from "../schemas/user-tweet";
import { findStoriesByUserSlug } from "../services/story";
import { findTweetsByUser } from "../services/tweet";
import {
  checkIfFollows,
  findAllUsers,
  findUserBySlug,
  follow,
  getUserFollowersCount,
  getUserFollowingCount,
  getUserTweetCount,
  unfollow,
  updateAvatarUser,
  updateCoverUser,
  upDateUserInfo,
} from "../services/user";
import { extendedRequest } from "../types/extended-types";
import { getPublicFormattedUrl } from "../utils/url";

export const getUser = async (req: extendedRequest, res: Response) => {
  const { slug } = req.params;

  const user = await findUserBySlug(slug);

  if (!user) {
    res.json({ error: "Usuário inexistante" });
    return;
  }

  const followingCount = await getUserFollowingCount(user.slug);
  const UserFollowersCount = await getUserFollowersCount(user.slug);
  const tweetCount = await getUserTweetCount(user.slug);

  res.json({ user, followingCount, UserFollowersCount, tweetCount });
};

export const getAllUser = async (req: extendedRequest, res: Response) => {
  try {
    const users = await findAllUsers();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar tweets" });
  }
};

export const getUserTweet = async (req: extendedRequest, res: Response) => {
  const { slug } = req.params;

  const safeData = userTweetsSchema.safeParse(req.query);
  if (!safeData.success) {
    res.status(500).json({ error: safeData.error.flatten().fieldErrors });
    return;
  }

  let perPage = safeData.data.perPage ?? 5;
  let curretPage = safeData.data.page ?? 0;

  const tweets = await findTweetsByUser(slug, curretPage, perPage);

  res.json({ tweets, page: curretPage });
};

export const getUserStories = async (req: extendedRequest, res: Response) => {
  const slug = req.params.slug;
  if (!slug) {
    return res.status(400).json({ error: "slug da story é obrigatório" });
  }
  // Lógica para buscar stories do usuário
  const stories = await findStoriesByUserSlug(slug);
  if (!stories) return res.status(404).json({ error: "Nenhuma story encontrada para este usuário" });
  res.json(stories);
}

export const followToggle = async (req: extendedRequest, res: Response) => {
  const { slug } = req.params;

  const me = req.userSlug as string;

  const hashUserToBeFollowed = await findUserBySlug(slug);
  if (!hashUserToBeFollowed) {
    res.json({ error: "Usuário inexistante" });
    return;
  }

  const followrs = await checkIfFollows(me, slug);
  if (!followrs) {
    await follow(me, slug);
    res.json({ following: true });
  } else {
    await unfollow(me, slug);
    res.json({ following: false });
  }
};

export const updataUser = async (req: extendedRequest, res: Response) => {

  const safeData = upDateUserSchema.safeParse(req.body);

  if (!safeData.success) {
    res.status(401).json({ error: safeData.error.flatten().fieldErrors });
    console.log(safeData.error.flatten().fieldErrors)
    return;
  }

  await upDateUserInfo(req.userSlug as string, safeData.data);
  res.json({});
};


export const updateAvatar = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string; // do JWT

  if (!req.file) {
    return res.status(400).json({ error: "Nenhum arquivo enviado" });
  }

  const user = await findUserBySlug(slug);
  if (!user) {
    return res.status(404).json({ error: "Usuário inexistente" });
  }

  const publicUrl = getPublicFormattedUrl(req.file.path);

  // Atualiza no banco o caminho acessível publicamente
  await updateAvatarUser(slug, { avatar: publicUrl });

  res.json({
    message: "Avatar atualizado com sucesso!",
  });
};


export const updateCover = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string;

  if (!req.file) {
    res.status(400).json({ error: "Nenhum arquivo enviado" });
    return;
  }

  const user = await findUserBySlug(slug);
  if (!user) {
    res.status(404).json({ error: "Usuário inexistente" });
    return;
  }

  const publicUrl = getPublicFormattedUrl(req.file.path);
  await updateCoverUser(slug, { cover: publicUrl });

  res.json({
    message: "Capa atualizada com sucesso!",
  });
};

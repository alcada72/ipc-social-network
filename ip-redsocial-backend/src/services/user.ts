import { Prisma } from "@prisma/client";
import { prisma } from "../utils/prisma";
import { getPublicURL } from "../utils/url";
import { createNotification } from "./notification";

export const findUserByEmail = async (email: string) => {
  const user = await prisma.user.findFirst({
    where: { email },
  });

  if (user) {
    return {
      ...user,
      avatar: getPublicURL(user.avatar),
      cover: getPublicURL(user.cover),
    };
  }
  
  return null;
};

export const findUserBySlug = async (slug: string) => {
  const user = await prisma.user.findFirst({
    select: {
      avatar: true,
      cover: true,
      slug: true,
      name: true,
      bio: true,
      link: true,
      email: true,
      followers: true,
      following: true,
    },
    where: { slug },
  });

  if (user) {
    return {
      ...user,
      avatar: getPublicURL(user.avatar),
      cover: getPublicURL(user.cover),
    };
  }
  return user;
};

export const createUser = async (data: Prisma.UserCreateInput) => {
  const newUser = await prisma.user.create({ data });

  if (newUser) {
    return {
      ...newUser,
      avatar: getPublicURL(newUser.avatar),
      cover: getPublicURL(newUser.cover),
    };
  }
};
export const findAllUsers = async () => {
  const users = await prisma.user.findMany({
    select: {
      avatar: true,
      slug: true,
      name: true,
    },
  });
  for (let tweetIndex in users) {
    users[tweetIndex].avatar = getPublicURL(users[tweetIndex].avatar);
  }
  return users;
};

export const getUserFollowingCount = async (slug: string) => {
  const count = await prisma.follow.count({
    where: { user1Slug: slug },
  });
  return count;
};

export const getUserFollowersCount = async (slug: string) => {
  const count = await prisma.follow.count({
    where: { user2Slug: slug },
  });
  return count;
};

export const getUserTweetCount = async (slug: string) => {
  const count = await prisma.tweet.count({
    where: { userSlug: slug },
  });
  return count;
};

export const checkIfFollows = async (user1Slug: string, user2Slug: string) => {
  const followrs = await prisma.follow.findFirst({
    where: { user1Slug, user2Slug },
  });

  return followrs ? true : false;
};

export const follow = async (user1Slug: string, user2Slug: string) => {
  if (user1Slug === user2Slug) {
    throw new Error("Você não pode seguir a si mesmo");
  }

  await prisma.follow.create({
    data: { user1Slug, user2Slug },
  });
  await createNotification(user2Slug, user1Slug, "follow");
};

export const unfollow = async (user1Slug: string, user2Slug: string) => {
  if (user1Slug === user2Slug) {
    throw new Error("Você não pode seguir a si mesmo");
  }

  await prisma.follow.deleteMany({
    where: { user1Slug, user2Slug },
  });
};

export const upDateUserInfo = async (
  slug: string,
  data: Prisma.UserUpdateInput
) => {
  await prisma.user.update({
    where: { slug },
    data,
  });
};

export const updateAvatarUser = async (
  slug: string,
  avatar: Prisma.UserUpdateInput
) => {
  return await prisma.user.update({
    where: { slug },
    data: avatar,
  });
};

export const updateCoverUser = async (
  slug: string,
  cover: Prisma.UserUpdateInput
) => {
  return await prisma.user.update({
    where: { slug },
    data: cover,
  });
};

export const getFollowing = async (slug: string): Promise<string[]> => {
  const followingSlugs: string[] = [];

  const reqfollow = await prisma.follow.findMany({
    select: { user2Slug: true },
    where: { user1Slug: slug },
  });

  for (let reqItem of reqfollow) {
    followingSlugs.push(reqItem.user2Slug);
  }

  return followingSlugs;
};

export const getFollowers = async (slug: string): Promise<string[]> => {
  const followers: string[] = [];

  const reqfollow = await prisma.follow.findMany({
    select: { user1Slug: true },
    where: { user2Slug: slug },
  });

  for (let reqItem of reqfollow) {
    followers.push(reqItem.user1Slug);
  }

  return followers;
};

export const getUserSuggestions = async (slug: string, limit: number) => {
  const following = await getFollowing(slug);

  const followingPlusMe = [...following, slug];

  type suggestion = Pick<
    Prisma.UserGetPayload<Prisma.UserDefaultArgs>,
    "name" | "avatar" | "slug"
  >;
  const suggestions: suggestion[] = await prisma.$queryRaw`
      SELECT 
        name, avatar, slug
      FROM "User"
      WHERE 
        slug NOT IN (${Prisma.join(followingPlusMe)})
      ORDER BY RANDOM()
      LIMIT (${limit})
  `;

  for (let sugIndex in suggestions) {
    suggestions[sugIndex].avatar = getPublicURL(suggestions[sugIndex].avatar);
  }

  return suggestions;
};


export const findUsersByQuery = async (
  query: string,
  page: number,
  perPage: number
) => {
  return prisma.user.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { slug: { contains: query, mode: "insensitive" } },
      ],
    },
    skip: page * perPage,
    take: perPage,
    select: { name: true, avatar: true, slug: true },
  });
};

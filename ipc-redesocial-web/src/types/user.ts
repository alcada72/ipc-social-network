export type followers = {
  id: number;
  user1Slug: string;
  user2Slug: string;
  createdAt: string;
};

export type following = {
  id: number;
  user1Slug: string;
  user2Slug: string;
  createdAt: string;
};

export type User = {
  avatar: string;
  cover: string;
  slug: string;
  name: string;
  bio?: string;
  link?: string;
  email?: string;
  followers?: followers[];
  following?: following[];
};

export type Props = {
  user: User;
  followingCount: number;
  UserFollowersCount: number;
  tweetCount: number;
};

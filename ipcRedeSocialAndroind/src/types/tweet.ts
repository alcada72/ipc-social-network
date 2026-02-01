import { User } from "./user";

export type Tweet = {
  id: number;
  user: User;
  body: string;
  image?: string;
  createdAT: string;
  answerOf: number;
  likes: Like[];
};

export type Like = {
  userSlug: string;
};

export type TweetProfile = {
  id: number;
  userSlug: string;
  body: string;
  image: string | null;
  createdAT: string; 
  answerOf: number;
  likes: Like[];
};

export type TweetResponse = {
  tweets: TweetProfile[];
  page: number;
};

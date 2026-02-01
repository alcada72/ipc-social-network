export type StoryItem = {
  id: string;
  userSlug: string;
  image: string;
  createdAt: string;
  validUntil: string;
  caption: string;
  user: {
    name: string;
    avatar: string;
    slug: string;
  };

};

export type StoryUser = {
  name: string;
  avatar: string;
  slug: string;
};


export type StoryGroup = {
  user: StoryUser;
  stories: StoryItem[];
  viewstories: StoryViewer[];
};


export type StoryViewer = {
  id: number;
  storyId: string;
  user: StoryUser;
};

export type StoryMe = {
  id: string;
  userSlug: string;
  image: string;
  textBody: string | null;
  caption: string | null;
  createdAt: string;
  validUntil: string;
  user: StoryUser;
  viewstories: StoryViewer[];
};

export type StoryList = StoryMe[];

export type StoryFeedResponse = StoryGroup[];

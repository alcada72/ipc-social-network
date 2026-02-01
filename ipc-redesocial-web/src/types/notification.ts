export type Notification = {
  id: string;
  type: string;
  isRead: boolean;
  createdAt: string;
  sender: {
    slug: string;
    name: string;
    avatar: string;
  };
  messageId?: string;
  tweetId?: number;
};

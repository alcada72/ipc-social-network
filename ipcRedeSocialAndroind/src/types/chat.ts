type User = {
  slug: string;
  name: string;
  avatar: string;
};

/* type Message = {
  content: string;
  createdAt: string;
  senderId: string;
}; */

export type Chat = {
  id: string;
  name: string;
  messages: Message[];
  chatUsers: {
    user: User;
  }[];
};

export type Message = {
  id: string;
  content: string;
  createdAt: string;
  senderId: string;
  chatId: string;
  sender: {
    slug: string;
    name: string;
    avatar: string;
  };
};

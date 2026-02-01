import { Server } from "socket.io";
import { prisma } from "../utils/prisma";
import { getPublicURL } from "../utils/url";
import { createNotification } from "./notification";

export const createChats = async (
  creatorSlug: string,
  userSlugs: string[],
  name: string
) => {
  const allSlugs = Array.from(new Set([...userSlugs, creatorSlug]));

  if (allSlugs.length < 1) {
    return { error: "Informe ao menos um usuário para criar o chat" };
  }


  const users = await prisma.user.findMany({
    where: { slug: { in: allSlugs } },
    select: { slug: true },
  });

  if (users.length !== allSlugs.length) {
    return { error: "Um ou mais usuários não foram encontrados" };
  }

  const chat = await prisma.chat.create({
    data: {
      name,
      chatUsers: {
        create: users.map((u) => ({
          user: { connect: { slug: u.slug } },
        })),
      },
    },
    include: {
      chatUsers: {
        include: {
          user: {
            select: {
              slug: true,
              name: true,
              avatar: true,
            },
          },
        },
      },
    },
  });

  chat.chatUsers.forEach((chatUser) => {
    if (chatUser.user.avatar) {
      chatUser.user.avatar = getPublicURL(chatUser.user.avatar);
    }
  });

  return chat;
};

export const getChats = async (userSlug: string) => {
  const user = await prisma.user.findUnique({ where: { slug: userSlug } });
  if (!user) {
    return { error: "Usuário não encontrado" };
  }

  // Obtém os chats
  const chats = await prisma.chat.findMany({
    where: {
      chatUsers: {
        some: {
          userSlug: user.slug,
        },
      },
    },
    include: {
      chatUsers: {
        include: {
          user: {
            select: {
              slug: true,
              name: true,
              avatar: true,
            },
          },
        },
      },
      messages: {
        take: 1,
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  // Corrige avatares para URL pública
  chats.forEach((chat) => {
    chat.chatUsers.forEach((chatUser) => {
      if (chatUser.user.avatar) {
        chatUser.user.avatar = getPublicURL(chatUser.user.avatar);
      }
    });
  });

  // Ordena chats por última mensagem
  const sortedChats = chats.sort((a, b) => {
    const dateA = a.messages[0]?.createdAt ?? new Date(0);
    const dateB = b.messages[0]?.createdAt ?? new Date(0);
    return dateB.getTime() - dateA.getTime();
  });

  // Busca os seguidores mútuos
  const follows = await prisma.follow.findMany({
    where: { user1Slug: userSlug },
    select: { user2Slug: true },
  });

  const followedSlugs = follows.map(f => f.user2Slug);

  const mutuals = await prisma.follow.findMany({
    where: {
      user1Slug: { in: followedSlugs },
      user2Slug: userSlug,
    },
    include: {
      user1: {
        select: {
          slug: true,
          name: true,
          avatar: true,
        },
      },
    },
  });

  const mutualUsers = mutuals.map(f => ({
    slug: f.user1.slug,
    name: f.user1.name,
    avatar: getPublicURL(f.user1.avatar),
  }));

  return {
    sortedChats,
    mutuals: mutualUsers,
  };
};

export const creatMessage = async (
  io: Server,
  chatId: string,
  senderSlug: string,
  content: string
) => {
  if (!content?.trim()) throw new Error("Mensagem vazia");

  const user = await prisma.user.findUnique({ where: { slug: senderSlug } });
  if (!user) throw new Error("Usuário não encontrado");

  const isParticipant = await prisma.chatUser.findFirst({
    where: { chatId, userSlug: senderSlug },
  });
  if (!isParticipant) throw new Error("Usuário não pertence a este chat");

  const message = await prisma.message.create({
    data: { chatId, senderId: user.slug, content },
    include: {
      sender: {
        select: { slug: true, name: true, avatar: true },
      },
    },
  });

  // 🔥 Emite mensagem em tempo real para a sala do chat
  io.to(chatId).emit("new_message", {
    chatId: message.chatId,
    id: message.id,
    content: message.content,
    sender: message.sender,
  });

  // 🔔 Notifica os outros participantes do chat
  const chatUsers = await prisma.chatUser.findMany({
    where: { chatId },
    select: { userSlug: true },
  });

  const receivers = chatUsers
    .map((u) => u.userSlug)
    .filter((slug) => slug !== senderSlug);

  await Promise.all(
    receivers.map(async (receiver) => {
      const notification = await createNotification(
        receiver,
        senderSlug,
        "message",
        undefined,
        message.id
      );
      io.to(receiver).emit("new_notification", notification);
    })
  );

  return message;
};

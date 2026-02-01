import { Response } from "express";
import { prisma } from "../utils/prisma";
import { extendedRequest } from "../types/extended-types";
import { findUserBySlug } from "../services/user";
import { chatSchema } from "../schemas/chat";
import { createChats, creatMessage, getChats } from "../services/chat";

// Criar chat (individual ou grupo)
export const createChat = async (req: extendedRequest, res: Response) => {
  try {
    const safeData = chatSchema.safeParse(req.body);
    if (!safeData.success) {
      res.status(400).json({ error: safeData.error.flatten().fieldErrors });
      return;
    }
    const chat = await createChats(
      req.userSlug as string,
      safeData.data.userSlugs,
      safeData.data.name
    );
    if (!chat) {
      res.status(400).json({ error: "Erro ao criar chat" });
      return;
    }
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: "Erro ao criar chat" });
  }
};
export const deleteChat = async (req: extendedRequest, res: Response) => {
  const chatId = req.params.id;
  const userSlug = req.userSlug;

  try {
    // Verifica se o chat existe e se o usuário participa dele
    const isParticipant = await prisma.chatUser.findFirst({
      where: { chatId, userSlug },
    });

    if (!isParticipant) {
      res.status(403).json({ error: "Você não participa deste chat" });
      return;
    }

    // Remove todas as mensagens (opcional, se tiver onDelete: Cascade no schema, pode ignorar)
    await prisma.message.deleteMany({ where: { chatId } });

    // Remove ligações de usuários com o chat
    await prisma.chatUser.deleteMany({ where: { chatId } });

    // Remove o chat
    await prisma.chat.delete({ where: { id: chatId } });

    res.json({ success: true, message: "Chat deletado com sucesso" });
  } catch (err) {
    console.error("Erro ao deletar chat:", err);
    res.status(500).json({ error: "Erro ao deletar o chat" });
  }
};

export const getUserChats = async (req: extendedRequest, res: Response) => {
  try {
    const chats = await getChats(req.userSlug as string);
    if (!chats) {
      res.status(404).json({ error: "Nenhum chat encontrado" });
      return;
    }
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar chats" });
  }
};

export const privateChat = async (req: extendedRequest, res: Response) => {
  const otherSlug = req.params.slug;
  const mySlug = req.userSlug as string;

  if (!otherSlug || otherSlug === mySlug) {
    res.status(400).json({ error: "Slug inválido" });
    return;
  }

  const existing = await prisma.chat.findFirst({
    where: {
      chatUsers: {
        some: { userSlug: mySlug },
      },
      AND: [
        {
          chatUsers: {
            some: { userSlug: otherSlug },
          },
        },
        {
          chatUsers: {
            every: {
              userSlug: { in: [mySlug, otherSlug] },
            },
          },
        },
      ],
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
      messages: { take: 1, orderBy: { createdAt: "desc" } },
    },
  });

  if (existing) {
    res.json(existing);
    return;
  }
  const targetUser = await prisma.user.findUnique({
    where: { slug: otherSlug },
  });
  if (!targetUser) {
    res.status(404).json({ error: "Usuário não encontrado" });
    return;
  }

  // Cria novo chat
  const chat = await prisma.chat.create({
    data: {
      name: null,
      chatUsers: {
        create: [
          { user: { connect: { slug: mySlug } } },
          { user: { connect: { slug: otherSlug } } },
        ],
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
      messages: { take: 1, orderBy: { createdAt: "desc" } },
    },
  });

  res.json(chat);
};

// Buscar mensagens de um chat
export const getMessages = async (req: extendedRequest, res: Response) => {
  try {
    const chatId = req.params.id;
    const messages = await prisma.message.findMany({
      where: { chatId },
      include: {
        sender: {
          select: {
            slug: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar mensagens" });
  }
};

// Enviar mensagem
export const sendMessage = async (req: extendedRequest, res: Response) => {
  try {
    const chatId = req.params.id;
    const userSlug = req.userSlug;
    const { content } = req.body;

    if (!chatId || !userSlug) {
      res.status(400).json({ error: "Dados inválidos" });
      return;
    }

    const message = await creatMessage(req.io!, chatId, userSlug, content);
    res.json(message);

  } catch (err: any) {
    res.status(500).json({ error: err.message || "Erro ao enviar mensagem" });
  }
};
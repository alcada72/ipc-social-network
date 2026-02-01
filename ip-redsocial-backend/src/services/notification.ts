import { prisma } from "../utils/prisma";

export const createNotification = async (
  receivUserSlug: string,
  senderSlug: string,
  type: string,
  tweetId?: number,
  messageId?: string
) => {
  const notification = await prisma.notification.create({
    data: {
      userSlug: receivUserSlug, // quem vai receber
      senderSlug,               // quem enviou
      type,
      tweetId,
      messageId,
    },
    include: {
      sender: { select: { slug: true, name: true, avatar: true } },
    },
  });

  return notification;
};

export const getUserNotification = async (userSlug: string) => {
  const notificationRead = await prisma.notification.findMany({
    where: { userSlug },
    orderBy: { createdAt: 'desc' },
    include: {
      sender: {
        select: {
          slug: true,
          name: true,
          avatar: true,
        },
      },
    },
  })

  return notificationRead
}


export const userReadNotification = async (userSlug: string, id: string) => {
  return await prisma.notification.updateMany({
    where: { id, userSlug },
    data: { isRead: true }
  })
}

export const userCountNoReadNotification = async (userSlug: string) => {
  const count = await prisma.notification.count({
    where: { userSlug, isRead: false }
  })
  return count
}

export const userReadAllNotification = async (userSlug: string) => {
  await prisma.notification.updateMany({
    where: { userSlug },
    data: { isRead: true }
  })
}

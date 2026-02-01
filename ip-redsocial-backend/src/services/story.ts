import { addHours } from 'date-fns';
import nodeCron from 'node-cron';
import { prisma } from '../utils/prisma';
import { getPublicURL } from '../utils/url';

const STORY_EXPIRATION_HOURS = 24;


// Executa todo minuto _ Eliminar automaticamente as stories expiradas
nodeCron.schedule("* * * * *", async () => {
  await prisma.story.deleteMany({
    where: {
      validUntil: {
        lt: new Date(),
      },
    },
  });
});

export const CreateStory = async (userSlug: string, imagePath: string, caption?: string) => {
  const story = await prisma.story.create({
    data: {
      userSlug: userSlug,
      image: imagePath,
      caption,
      validUntil: addHours(new Date(), STORY_EXPIRATION_HOURS) 
    }
  });

  return story;
}

export const findStoriesByUserSlug = async (userSlug: string) => {
  const UserStories = await prisma.story.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      viewstories: {
        select: {
          id: true,
          storyId: true,
          user: {
            select: {
              name: true,
              avatar: true,
              slug: true,
            },

          },
        }
      }
    },
    where: { userSlug: userSlug },
    orderBy: { createdAt: "desc" },
  })

  const currentTime = new Date();

  let validStories = []

  for (let story of UserStories) {
    if (story.validUntil > currentTime) {
      story.user.avatar = getPublicURL(story.user.avatar);
      const viewers = story.viewstories
      for (const viewerIndex in viewers) {
        viewers[viewerIndex].user.avatar = getPublicURL(viewers[viewerIndex].user.avatar);
      }
      if (story.image) {
        story.image = getPublicURL(story.image);
      }

      validStories.push(story);
    }
  }
  return validStories;
}

export const findStoriesById = async (Id: string) => {
  const IdStory = await prisma.story.findFirst({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },

      },
      viewstories: true
    },
    where: { id: Id }
  })

  if (IdStory) {
    IdStory.user.avatar = getPublicURL(IdStory.user.avatar);
    if (IdStory.image) {
      IdStory.image = getPublicURL(IdStory.image)
    }
    return IdStory;
  }
  return null;
}
export const CheckIfstoriesIsVisualized = async (userSlug: string, Id: string) => {
  const isVisualized = await prisma.viewstory.findFirst({
    where: {
      userSlug: userSlug,
      storyId: Id
    }
  })
  return isVisualized ? true : false;
}
export const VisualizerStory = async (userSlug: string, Id: string) => {
  return await prisma.viewstory.create({
    data: {
      userSlug: userSlug,
      storyId: Id
    }
  })
}

export const deleteStoryById = async (Id: string) => {
  const result = await prisma.story.deleteMany({
    where: { id: Id }
  })
  return result ? true : false;
}

export const findStoryFeed = async (
  following: string[],
  currentPage: number,
  perPage: number
) => {
  const now = new Date();

  // Busca stories ativos dos usuários seguidos
  const stories = await prisma.story.findMany({
    include: {
      user: {
        select: {
          name: true,
          avatar: true,
          slug: true,
        },
      },
      viewstories: true
    },
    where: {
      userSlug: { in: following },
      validUntil: { gt: now }, // 🔥 só stories ativos
    },
    orderBy: { createdAt: "desc" },
  });

  // Converte URLs
  for (let story of stories) {
    story.user.avatar = getPublicURL(story.user.avatar);

    if (story.image) {
      story.image = getPublicURL(story.image);
    }
  }

  // AGRUPAR POR USUÁRIO
  const grouped = Object.values(
    stories.reduce((acc: any, story) => {
      if (!acc[story.userSlug]) {
        acc[story.userSlug] = {
          user: story.user,
          stories: [],
        };
      }

      acc[story.userSlug].stories.push(story);

      return acc;
    }, {})
  );

  // Paginação pós agrupamento
  const start = currentPage * perPage;
  const end = start + perPage;

  return grouped.slice(start, end);
};

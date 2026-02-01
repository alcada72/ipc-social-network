import { Response } from "express";
import { storySchema } from "../schemas/story";
import { CheckIfstoriesIsVisualized, CreateStory, deleteStoryById, findStoriesById, VisualizerStory } from "../services/story";
import { extendedRequest } from "../types/extended-types";
import { getPublicFormattedUrl } from "../utils/url";
import { findStoriesByUserSlug } from './../services/story';

export const addStory = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "Imagem da story é obrigatória" });
  }
  const safeData = storySchema.safeParse(req.body);
  if (!safeData.success) {
    res.status(500).json({ error: safeData.error.flatten().fieldErrors });
    return;
  }
  const imageFormated = getPublicFormattedUrl(file.path) as string

  const story = await CreateStory(slug, imageFormated, safeData.data.caption);

  res.json(story);
}


export const getStoryById = async (req: extendedRequest, res: Response) => {
  const storyId = req.params.id;
  if (!storyId) {
    return res.status(400).json({ error: "ID da story é obrigatório" });
  }
  const story = await findStoriesById(storyId);
  if (story) {
    res.json(story);
  } else {
    res.status(404).json({ error: "Story não encontrada" });
  }

}

export const getMeStories = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string
  if (!slug) {
    return res.status(400).json({ error: "Usuario enexistente " });
  }

  const stories = await findStoriesByUserSlug(slug)
  if (stories) {
    res.status(200).json(stories);
  } else {
    res.status(404).json({ error: "Voçe não tem stories" });
  }
}



export const addViewer = async (req: extendedRequest, res: Response) => {
  const slug = req.userSlug as string
  const storyId = req.params.id;
  if (!slug) {
    return res.status(400).json({ error: "Usuario enexistente " });
  }

  const check = await CheckIfstoriesIsVisualized(slug, storyId)
  if (!check) {
    await VisualizerStory(slug, storyId)
  }
  res.json(check)
}

export const deleteStory = async (req: extendedRequest, res: Response) => {
  const storyId = req.params.id;
  if (!storyId) {
    return res.status(400).json({ error: "ID da story é obrigatório" });
  }

  const result = await deleteStoryById(storyId);
  if (result) {
    res.json({ success: "Story deletada com sucesso" });
  } else {
    res.status(404).json({ error: "Story não encontrada" });
  }
}

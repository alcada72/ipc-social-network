import { Response } from "express";
import { extendedRequest } from "../types/extended-types";
import { getTrending } from "../services/trend";

export const getTrends = async (req: extendedRequest, res: Response) => {
  const trends = await getTrending();
  res.json({ trends });
};

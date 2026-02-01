import { Request, Response } from "express";
import { extendedRequest } from "../types/extended-types";

export const ping = (req: Request, res: Response) => {
  res.json({
    pong: true,
  });
};
export const privateping = (req: extendedRequest, res: Response) => {
  res.json({
    pong: true,
    slug: req.userSlug,
  });
};

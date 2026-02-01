import { Response } from "express";
import { getUserNotification, userCountNoReadNotification, userReadAllNotification, userReadNotification } from "../services/notification";
import { extendedRequest } from "../types/extended-types";

export const getNotification = async (req: extendedRequest, res: Response) => {
  const userSlug = req.userSlug as string
  const notification = await getUserNotification(userSlug)
  res.status(200).json(notification)
}

export const readNoification = async (req: extendedRequest, res: Response) => {
  const userSlug = req.userSlug as string
  const { id } = req.params
  const notification = await userReadNotification(userSlug, id)
  res.status(200).json(notification)
}

export const readAllNoification = async (req: extendedRequest, res: Response) => {
  const userSlug = req.userSlug as string
  const notification = await userReadAllNotification(userSlug)
  res.status(200).json(notification)
}

export const CountNoReadNotification = async (req: extendedRequest, res: Response) => {
  const userSlug = req.userSlug as string
  const count = await userCountNoReadNotification(userSlug)
  res.json(count)
}
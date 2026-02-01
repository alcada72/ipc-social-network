// types/extended-types.ts
import { Request } from "express";
import { Server as SocketIOServer } from "socket.io";

export interface extendedRequest extends Request {
  userSlug?: string;
  io?: SocketIOServer;
}

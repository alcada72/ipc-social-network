// utils/auth-server.ts
import { IncomingMessage } from "http";
import { parse } from "cookie";
import { TOKEN_KEY, SLUG_KEY } from "./auth";

export const getAuthFromRequest = (req: IncomingMessage) => {
  const cookies = parse(req.headers.cookie || "");
  const token = cookies[TOKEN_KEY] || null;
  const slug = cookies[SLUG_KEY] || null;
  return { token, slug };
};

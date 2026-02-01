import cors from "cors";
import dotenv from "dotenv";
import express, { NextFunction, Request, Response, urlencoded } from "express";
import helmet from "helmet";
import http from "http";
import path from "path";
import { Server } from "socket.io";
import { mainRouter } from "./routes/main";
import { creatMessage } from "./services/chat";
import { extendedRequest } from "./types/extended-types";

dotenv.config();

const app = express();
const httpServer = http.createServer(app);
const onlineUsers = new Map<string, string>();

const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const io = new Server(httpServer, { cors: corsOptions });

// Middleware para adicionar io às requisições
app.use((req, res, next) => {
  (req as extendedRequest).io = io;
  next();
});

// Segurança e parsing
app.use(helmet());
app.use(cors(corsOptions));
app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Servir uploads
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"), {
    setHeaders: (res) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);

// Rotas
app.use(mainRouter);

// Tratamento de erros
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Erro interno:", err);
  res.status(500).json({ error: "Erro interno no servidor." });
});

// Socket.IO
io.on("connection", (socket) => {
  socket.on("user_online", (userSlug) => {
    if (!userSlug) return;
    onlineUsers.set(socket.id, userSlug);
    socket.broadcast.emit("user_status_changed", { slug: userSlug, isOnline: true });
  });

  socket.on("join_chat", (chatId) => {
    if (!chatId) return;
    socket.join(chatId);
    console.log(`Socket ${socket.id} entrou na sala ${chatId}`);
  });

  socket.on("send_message", async ({ chatId, content, userSlug }) => {
    if (!chatId || !userSlug || !content?.trim()) return;
    try {
      await creatMessage(io, chatId, userSlug, content);
    } catch (err) {
      console.error("Erro ao enviar mensagem:", err);
      socket.emit("error_message", { error: "Falha ao enviar mensagem" });
    }
  });

  socket.on("typing", ({ chatId, senderSlug }) => {
    if (!chatId || !senderSlug) return;
    socket.to(chatId).emit("typing", { chatId, senderSlug });
  });

  socket.on("stop_typing", ({ chatId }) => {
    if (!chatId) return;
    socket.to(chatId).emit("stop_typing", { chatId });
  });

  socket.on("disconnect", () => {
    const userSlug = onlineUsers.get(socket.id);
    if (userSlug) {
      onlineUsers.delete(socket.id);
      socket.broadcast.emit("user_status_changed", { slug: userSlug, isOnline: false });
    }
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT} 🚀`));

import { Router } from "express";
import * as authController from "../controllers/auth";
import * as chatController from "../controllers/chat";
import * as feedController from "../controllers/feed";
import * as notification from "../controllers/notification";
import * as pingController from "../controllers/ping";
import * as searchController from "../controllers/search";
import * as storyController from "../controllers/story";
import * as suggestionsController from "../controllers/suggestions";
import * as trendingController from "../controllers/trending";
import * as tweetController from "../controllers/tweet";
import * as userController from "../controllers/user";
import { verifyJWT } from "../utils/jwt";
import { upload } from "../utils/uploadsLocal";

export const mainRouter = Router();

//rotas de ping
mainRouter.get("/ping", pingController.ping);
mainRouter.get("/privateping", verifyJWT, pingController.privateping);

/* Rotas Plublicas */

//Rotas de autenticação e autorização
mainRouter.post("/auth/signup", authController.signup);
mainRouter.post("/auth/signin", authController.signin);

/* Rotas Privadas */
/* Rotas do usuario logado */

//Roats de gestão de Publicaçãoes
mainRouter.post(
  "/tweet",
  verifyJWT,
  upload.single("image"),
  tweetController.addTweet
);
mainRouter.get("/tweet/:id", verifyJWT, tweetController.getTweet);
mainRouter.get("/tweet/:id/answers", verifyJWT, tweetController.getAnswers);
mainRouter.get("/tweet/:id/answers/count", verifyJWT, tweetController.getAnswersCountComents);
mainRouter.post("/tweet/:id/like", verifyJWT, tweetController.likeToggle);
mainRouter.get("/tweets", verifyJWT, tweetController.getAllTweets);
mainRouter.delete("/tweet/:id", verifyJWT, tweetController.deleteTweet);
mainRouter.delete("/tweets", verifyJWT, tweetController.deleteAllUserTweets);

//rotas do usuario
mainRouter.get("/user/:slug", verifyJWT, userController.getUser);
mainRouter.get("/user/:slug/tweets", verifyJWT, userController.getUserTweet);
mainRouter.get("/users", verifyJWT, userController.getAllUser);
mainRouter.post("/user/:slug/follow", verifyJWT, userController.followToggle);
mainRouter.put("/user", verifyJWT, userController.updataUser);
mainRouter.get("/user/:slug/stories", verifyJWT, userController.getUserStories)
mainRouter.put(
  "/user/avatar",
  verifyJWT,
  upload.single("avatar"),
  userController.updateAvatar
);
mainRouter.put(
  "/user/cover",
  verifyJWT,
  upload.single("cover"),
  userController.updateCover
);

//Rotas de Story
mainRouter.post("/story", upload.single("image"), verifyJWT, storyController.addStory);
mainRouter.delete("/story/:id", verifyJWT, storyController.deleteStory);
mainRouter.get("/stories/me", verifyJWT, storyController.getMeStories)
mainRouter.post("/stories/:id/view", verifyJWT, storyController.addViewer)

//Rotas do sistema(feed...)
mainRouter.get("/feed", verifyJWT, feedController.getFeed);
mainRouter.get("/feed/stories", verifyJWT, feedController.getFollowingStory);
mainRouter.get("/search", verifyJWT, searchController.searchTweets);
mainRouter.get("/trending", verifyJWT, trendingController.getTrends);
mainRouter.get("/suggestions", verifyJWT, suggestionsController.getSuggestions);

// Rotas de chat
mainRouter.post("/chat", verifyJWT, chatController.createChat);
mainRouter.delete("/chat/:id", verifyJWT, chatController.deleteChat);
mainRouter.post("/chat/user/:slug", verifyJWT, chatController.privateChat);
mainRouter.get("/chat", verifyJWT, chatController.getUserChats);
mainRouter.get("/chat/:id/messages", verifyJWT, chatController.getMessages);
mainRouter.post("/chat/:id/message", verifyJWT, chatController.sendMessage);

//Rotas de notifacação
mainRouter.get('/notifications', verifyJWT, notification.getNotification)
mainRouter.put('/notification/:id/read', verifyJWT, notification.readNoification)
mainRouter.post('/notification/read', verifyJWT, notification.readAllNoification)
mainRouter.get('/notifications/count', verifyJWT, notification.CountNoReadNotification)

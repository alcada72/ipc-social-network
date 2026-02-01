/*
  Warnings:

  - A unique constraint covering the columns `[userSlug,tweetId]` on the table `Tweetlike` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE INDEX "ChatUser_userSlug_idx" ON "ChatUser"("userSlug");

-- CreateIndex
CREATE INDEX "ChatUser_chatId_idx" ON "ChatUser"("chatId");

-- CreateIndex
CREATE INDEX "Message_chatId_idx" ON "Message"("chatId");

-- CreateIndex
CREATE INDEX "Message_senderId_idx" ON "Message"("senderId");

-- CreateIndex
CREATE INDEX "Tweet_userSlug_idx" ON "Tweet"("userSlug");

-- CreateIndex
CREATE INDEX "Tweetlike_tweetId_idx" ON "Tweetlike"("tweetId");

-- CreateIndex
CREATE UNIQUE INDEX "Tweetlike_userSlug_tweetId_key" ON "Tweetlike"("userSlug", "tweetId");

-- CreateIndex
CREATE INDEX "follow_user1Slug_idx" ON "follow"("user1Slug");

-- CreateIndex
CREATE INDEX "follow_user2Slug_idx" ON "follow"("user2Slug");

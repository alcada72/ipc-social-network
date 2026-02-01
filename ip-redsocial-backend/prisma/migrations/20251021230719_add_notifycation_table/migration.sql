-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "userSlug" TEXT NOT NULL,
    "senderSlug" TEXT,
    "tweetId" INTEGER,
    "messageId" TEXT,
    "type" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Notification_userSlug_idx" ON "Notification"("userSlug");

-- CreateIndex
CREATE INDEX "Notification_senderSlug_idx" ON "Notification"("senderSlug");

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userSlug_fkey" FOREIGN KEY ("userSlug") REFERENCES "User"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_senderSlug_fkey" FOREIGN KEY ("senderSlug") REFERENCES "User"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_tweetId_fkey" FOREIGN KEY ("tweetId") REFERENCES "Tweet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "Message"("id") ON DELETE CASCADE ON UPDATE CASCADE;

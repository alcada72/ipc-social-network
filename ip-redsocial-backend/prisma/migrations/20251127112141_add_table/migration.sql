-- CreateTable
CREATE TABLE "Viewstory" (
    "id" SERIAL NOT NULL,
    "userSlug" TEXT NOT NULL,
    "storyId" TEXT NOT NULL,

    CONSTRAINT "Viewstory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Viewstory_storyId_idx" ON "Viewstory"("storyId");

-- CreateIndex
CREATE UNIQUE INDEX "Viewstory_userSlug_storyId_key" ON "Viewstory"("userSlug", "storyId");

-- AddForeignKey
ALTER TABLE "Viewstory" ADD CONSTRAINT "Viewstory_userSlug_fkey" FOREIGN KEY ("userSlug") REFERENCES "User"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Viewstory" ADD CONSTRAINT "Viewstory_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story"("id") ON DELETE CASCADE ON UPDATE CASCADE;

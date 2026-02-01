-- CreateTable
CREATE TABLE "Story" (
    "id" TEXT NOT NULL,
    "userSlug" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "validUntil" TIMESTAMP(3),

    CONSTRAINT "Story_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Story_userSlug_idx" ON "Story"("userSlug");

-- AddForeignKey
ALTER TABLE "Story" ADD CONSTRAINT "Story_userSlug_fkey" FOREIGN KEY ("userSlug") REFERENCES "User"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AlterTable
ALTER TABLE "Story" ADD COLUMN     "caption" TEXT,
ADD COLUMN     "textBody" TEXT,
ALTER COLUMN "image" DROP NOT NULL;

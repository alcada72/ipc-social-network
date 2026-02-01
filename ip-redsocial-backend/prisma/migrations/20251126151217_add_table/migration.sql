/*
  Warnings:

  - Made the column `validUntil` on table `Story` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Story" ALTER COLUMN "validUntil" SET NOT NULL;

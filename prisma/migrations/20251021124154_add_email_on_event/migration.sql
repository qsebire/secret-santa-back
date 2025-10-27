/*
  Warnings:

  - Added the required column `emailContent` to the `Event` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emailSubject` to the `Event` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "emailContent" TEXT NOT NULL,
ADD COLUMN     "emailSubject" TEXT NOT NULL;

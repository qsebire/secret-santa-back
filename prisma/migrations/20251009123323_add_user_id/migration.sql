/*
  Warnings:

  - You are about to drop the column `userID` on the `Guest` table. All the data in the column will be lost.
  - Added the required column `userId` to the `Event` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Guest" DROP COLUMN "userID",
ADD COLUMN     "userId" TEXT;

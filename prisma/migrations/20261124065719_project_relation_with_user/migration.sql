/*
  Warnings:

  - You are about to drop the column `profileId` on the `member_projects` table. All the data in the column will be lost.
  - Added the required column `userId` to the `member_projects` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "member_projects" DROP CONSTRAINT "member_projects_profileId_fkey";

-- DropIndex
DROP INDEX "member_projects_profileId_idx";

-- AlterTable
ALTER TABLE "member_projects" DROP COLUMN "profileId",
ADD COLUMN     "userId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "member_projects_userId_idx" ON "member_projects"("userId");

-- AddForeignKey
ALTER TABLE "member_projects" ADD CONSTRAINT "member_projects_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

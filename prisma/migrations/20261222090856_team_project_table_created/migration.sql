/*
  Warnings:

  - You are about to drop the column `type` on the `achievements` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "achievements_type_status_date_idx";

-- AlterTable
ALTER TABLE "achievements" DROP COLUMN "type";

-- DropEnum
DROP TYPE "AchievementType";

-- CreateTable
CREATE TABLE "team_projects" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "coverImage" TEXT,
    "liveUrl" TEXT,
    "githubClientUrl" TEXT,
    "githubServerUrl" TEXT,
    "tags" TEXT[],
    "participantIds" TEXT[],
    "status" "ContentStatus" NOT NULL DEFAULT 'PENDING',
    "reasonForRejection" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,
    "teamId" TEXT,

    CONSTRAINT "team_projects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "team_projects_slug_key" ON "team_projects"("slug");

-- CreateIndex
CREATE INDEX "team_projects_status_createdAt_idx" ON "team_projects"("status", "createdAt");

-- CreateIndex
CREATE INDEX "achievements_status_date_idx" ON "achievements"("status", "date");

-- AddForeignKey
ALTER TABLE "team_projects" ADD CONSTRAINT "team_projects_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "team_projects" ADD CONSTRAINT "team_projects_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "teams"("id") ON DELETE SET NULL ON UPDATE CASCADE;

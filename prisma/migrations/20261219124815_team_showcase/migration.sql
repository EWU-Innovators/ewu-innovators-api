/*
  Warnings:

  - You are about to drop the `TeamShowcase` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "TeamShowcase" DROP CONSTRAINT "TeamShowcase_profileId_fkey";

-- DropTable
DROP TABLE "TeamShowcase";

-- CreateTable
CREATE TABLE "team_showcase" (
    "id" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "displayOrder" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "profileId" TEXT NOT NULL,

    CONSTRAINT "team_showcase_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "team_showcase_profileId_key" ON "team_showcase"("profileId");

-- AddForeignKey
ALTER TABLE "team_showcase" ADD CONSTRAINT "team_showcase_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "member_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

/*
  Warnings:

  - The `position` column on the `team_memberships` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "TeamPosition" AS ENUM ('LEAD', 'MEMBER');

-- AlterTable
ALTER TABLE "team_memberships" DROP COLUMN "position",
ADD COLUMN     "position" "TeamPosition" NOT NULL DEFAULT 'MEMBER';

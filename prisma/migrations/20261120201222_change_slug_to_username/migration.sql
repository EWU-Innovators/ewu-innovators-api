/*
  Warnings:

  - You are about to drop the column `slug` on the `member_profiles` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[username]` on the table `member_profiles` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `username` to the `member_profiles` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "member_profiles_slug_key";

-- AlterTable
ALTER TABLE "member_profiles" DROP COLUMN "slug",
ADD COLUMN     "username" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "member_profiles_username_key" ON "member_profiles"("username");

/*
  Warnings:

  - You are about to drop the column `designation` on the `TeamShowcase` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `TeamShowcase` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "TeamShowcase" DROP COLUMN "designation",
DROP COLUMN "name";

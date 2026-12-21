/*
  Warnings:

  - Added the required column `image` to the `TeamShowcase` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TeamShowcase" ADD COLUMN     "image" TEXT NOT NULL;

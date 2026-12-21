/*
  Warnings:

  - Added the required column `designation` to the `invitations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invitations" ADD COLUMN     "designation" TEXT NOT NULL;

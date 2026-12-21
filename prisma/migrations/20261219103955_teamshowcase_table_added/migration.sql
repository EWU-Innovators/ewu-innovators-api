-- CreateTable
CREATE TABLE "TeamShowcase" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "displayOrder" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "profileId" TEXT NOT NULL,

    CONSTRAINT "TeamShowcase_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeamShowcase_profileId_key" ON "TeamShowcase"("profileId");

-- AddForeignKey
ALTER TABLE "TeamShowcase" ADD CONSTRAINT "TeamShowcase_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "member_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

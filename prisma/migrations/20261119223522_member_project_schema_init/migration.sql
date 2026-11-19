-- CreateTable
CREATE TABLE "member_projects" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "coverImage" TEXT,
    "liveUrl" TEXT,
    "githubClientUrl" TEXT,
    "githubServerUrl" TEXT,
    "tags" TEXT[],
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "profileId" TEXT NOT NULL,

    CONSTRAINT "member_projects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "member_projects_profileId_idx" ON "member_projects"("profileId");

-- AddForeignKey
ALTER TABLE "member_projects" ADD CONSTRAINT "member_projects_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "member_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

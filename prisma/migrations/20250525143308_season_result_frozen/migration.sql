-- CreateTable
CREATE TABLE "SeasonResultFrozen" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "position" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SeasonResultFrozen_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SeasonResultFrozen" ADD CONSTRAINT "SeasonResultFrozen_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonResultFrozen" ADD CONSTRAINT "SeasonResultFrozen_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

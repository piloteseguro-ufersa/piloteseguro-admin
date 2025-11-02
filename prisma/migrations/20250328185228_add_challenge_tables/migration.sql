-- AlterTable
ALTER TABLE "UserScore" ADD COLUMN     "challengeId" TEXT;

-- CreateTable
CREATE TABLE "WeeklyChallenge" (
    "id" TEXT NOT NULL,
    "startAt" TIMESTAMP(3) NOT NULL,
    "endAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WeeklyChallenge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Challenge" (
    "id" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "weeklyChallengeId" TEXT NOT NULL,
    "scoreTypeId" INTEGER NOT NULL,

    CONSTRAINT "Challenge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SeasonAward" (
    "id" TEXT NOT NULL,
    "confirm" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,

    CONSTRAINT "SeasonAward_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UserScore" ADD CONSTRAINT "UserScore_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "Challenge"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Challenge" ADD CONSTRAINT "Challenge_weeklyChallengeId_fkey" FOREIGN KEY ("weeklyChallengeId") REFERENCES "WeeklyChallenge"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Challenge" ADD CONSTRAINT "Challenge_scoreTypeId_fkey" FOREIGN KEY ("scoreTypeId") REFERENCES "ScoreType"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonAward" ADD CONSTRAINT "SeasonAward_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonAward" ADD CONSTRAINT "SeasonAward_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

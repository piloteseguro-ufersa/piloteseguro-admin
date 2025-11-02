/*
  Warnings:

  - You are about to drop the `SeasonResultMotoboyFronze` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "SeasonResultMotoboyFronze" DROP CONSTRAINT "SeasonResultMotoboyFronze_seasonResultFrozenId_fkey";

-- DropForeignKey
ALTER TABLE "SeasonResultMotoboyFronze" DROP CONSTRAINT "SeasonResultMotoboyFronze_userId_fkey";

-- DropTable
DROP TABLE "SeasonResultMotoboyFronze";

-- CreateTable
CREATE TABLE "SeasonResultMotoboyFrozen" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "position" INTEGER NOT NULL,
    "seasonResultFrozenId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SeasonResultMotoboyFrozen_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SeasonResultMotoboyFrozen" ADD CONSTRAINT "SeasonResultMotoboyFrozen_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonResultMotoboyFrozen" ADD CONSTRAINT "SeasonResultMotoboyFrozen_seasonResultFrozenId_fkey" FOREIGN KEY ("seasonResultFrozenId") REFERENCES "SeasonResultFrozen"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

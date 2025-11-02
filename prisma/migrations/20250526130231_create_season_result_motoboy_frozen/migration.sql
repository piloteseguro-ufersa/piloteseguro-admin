/*
  Warnings:

  - You are about to drop the column `position` on the `SeasonResultFrozen` table. All the data in the column will be lost.
  - You are about to drop the column `score` on the `SeasonResultFrozen` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `SeasonResultFrozen` table. All the data in the column will be lost.
  - Added the required column `createdByUserId` to the `SeasonResultFrozen` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "SeasonResultFrozen" DROP CONSTRAINT "SeasonResultFrozen_userId_fkey";

-- AlterTable
ALTER TABLE "SeasonResultFrozen" DROP COLUMN "position",
DROP COLUMN "score",
DROP COLUMN "userId",
ADD COLUMN     "cityId" TEXT,
ADD COLUMN     "createdByUserId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "SeasonResultMotoboyFronze" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "position" INTEGER NOT NULL,
    "seasonResultFrozenId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SeasonResultMotoboyFronze_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SeasonResultFrozen" ADD CONSTRAINT "SeasonResultFrozen_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonResultFrozen" ADD CONSTRAINT "SeasonResultFrozen_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonResultMotoboyFronze" ADD CONSTRAINT "SeasonResultMotoboyFronze_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "SeasonResultMotoboyFronze" ADD CONSTRAINT "SeasonResultMotoboyFronze_seasonResultFrozenId_fkey" FOREIGN KEY ("seasonResultFrozenId") REFERENCES "SeasonResultFrozen"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

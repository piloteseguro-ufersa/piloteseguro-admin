-- AlterTable
ALTER TABLE "ScoreType" ADD COLUMN     "updatedAt" TIMESTAMP(3),
ADD COLUMN     "updatedById" TEXT;

-- AddForeignKey
ALTER TABLE "ScoreType" ADD CONSTRAINT "ScoreType_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

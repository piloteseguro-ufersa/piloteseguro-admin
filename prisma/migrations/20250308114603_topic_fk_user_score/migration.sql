-- AlterTable
ALTER TABLE "UserScore" ADD COLUMN     "moduleId" TEXT,
ADD COLUMN     "topicId" TEXT;

-- AddForeignKey
ALTER TABLE "UserScore" ADD CONSTRAINT "UserScore_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "UserScore" ADD CONSTRAINT "UserScore_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

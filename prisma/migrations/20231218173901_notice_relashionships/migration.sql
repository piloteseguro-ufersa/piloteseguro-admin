/*
  Warnings:

  - Added the required column `noticeId` to the `Enrollment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `active` to the `Notice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `noticeId` to the `Vacancy` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Enrollment" ADD COLUMN     "noticeId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Notice" ADD COLUMN     "active" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "Vacancy" ADD COLUMN     "noticeId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Enrollment" ADD CONSTRAINT "Enrollment_noticeId_fkey" FOREIGN KEY ("noticeId") REFERENCES "Notice"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Vacancy" ADD CONSTRAINT "Vacancy_noticeId_fkey" FOREIGN KEY ("noticeId") REFERENCES "Notice"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

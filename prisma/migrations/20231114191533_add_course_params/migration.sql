-- AlterTable
ALTER TABLE "Course" ADD COLUMN     "optionsPerQuestion" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "questionMaxPoint" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "questionsPerModule" INTEGER NOT NULL DEFAULT 0;

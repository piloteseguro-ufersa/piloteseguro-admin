/*
  Warnings:

  - You are about to drop the column `moduleId` on the `Content` table. All the data in the column will be lost.
  - You are about to drop the column `videoUrl` on the `Content` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Module` table. All the data in the column will be lost.
  - You are about to drop the `Enrollment` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[topicId]` on the table `Content` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `order` to the `Content` table without a default value. This is not possible if the table is not empty.
  - Added the required column `topicId` to the `Content` table without a default value. This is not possible if the table is not empty.
  - Added the required column `active` to the `Course` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Module` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('TEXT', 'IMAGE', 'VIDEO', 'ANIMATION', 'AUDIO');

-- DropForeignKey
ALTER TABLE "Content" DROP CONSTRAINT "Content_moduleId_fkey";

-- DropForeignKey
ALTER TABLE "Enrollment" DROP CONSTRAINT "Enrollment_courseId_fkey";

-- DropForeignKey
ALTER TABLE "Enrollment" DROP CONSTRAINT "Enrollment_userId_fkey";

-- DropIndex
DROP INDEX "Content_moduleId_key";

-- AlterTable
ALTER TABLE "Content" DROP COLUMN "moduleId",
DROP COLUMN "videoUrl",
ADD COLUMN     "mediaType" "MediaType" NOT NULL DEFAULT 'TEXT',
ADD COLUMN     "order" INTEGER NOT NULL,
ADD COLUMN     "topicId" TEXT NOT NULL,
ADD COLUMN     "url" VARCHAR(255),
ALTER COLUMN "title" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "content" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Course" ADD COLUMN     "active" BOOLEAN NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Module" DROP COLUMN "name",
ADD COLUMN     "iconUrl" VARCHAR(255),
ADD COLUMN     "title" VARCHAR(255) NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Person" ADD COLUMN     "city" VARCHAR(50) DEFAULT 'Mossoró',
ADD COLUMN     "state" VARCHAR(2) DEFAULT 'RN';

-- AlterTable
ALTER TABLE "Questionnaire" ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "profileImgUrl" VARCHAR(255);

-- DropTable
DROP TABLE "Enrollment";

-- CreateTable
CREATE TABLE "Topic" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "order" INTEGER NOT NULL,
    "thumbnailUrl" VARCHAR(255),
    "moduleId" TEXT NOT NULL,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Progress" (
    "id" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "endedAt" TIMESTAMP(3) NOT NULL,
    "finished" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,

    CONSTRAINT "Progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Topic_moduleId_key" ON "Topic"("moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "Progress_userId_key" ON "Progress"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Progress_topicId_key" ON "Progress"("topicId");

-- CreateIndex
CREATE UNIQUE INDEX "Content_topicId_key" ON "Content"("topicId");

-- AddForeignKey
ALTER TABLE "Topic" ADD CONSTRAINT "Topic_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Content" ADD CONSTRAINT "Content_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

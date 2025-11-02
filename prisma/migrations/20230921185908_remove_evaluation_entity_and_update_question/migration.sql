/*
  Warnings:

  - You are about to drop the column `text` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the `Evaluation` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `question` to the `Question` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Evaluation" DROP CONSTRAINT "Evaluation_moduleId_fkey";

-- DropForeignKey
ALTER TABLE "Evaluation" DROP CONSTRAINT "Evaluation_userId_fkey";

-- AlterTable
ALTER TABLE "Question" DROP COLUMN "text",
ADD COLUMN     "content" VARCHAR(255),
ADD COLUMN     "imageUrl" VARCHAR(255),
ADD COLUMN     "question" VARCHAR(255) NOT NULL;

-- DropTable
DROP TABLE "Evaluation";

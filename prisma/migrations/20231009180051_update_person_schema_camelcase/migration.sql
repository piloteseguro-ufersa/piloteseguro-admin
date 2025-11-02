/*
  Warnings:

  - You are about to drop the column `birthdate` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `zipcode` on the `Person` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Person" DROP COLUMN "birthdate",
DROP COLUMN "zipcode",
ADD COLUMN     "birthDate" VARCHAR(10),
ADD COLUMN     "zipCode" VARCHAR(10);

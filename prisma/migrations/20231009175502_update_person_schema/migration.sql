/*
  Warnings:

  - You are about to drop the column `address` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `state` on the `Person` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Person" DROP COLUMN "address",
DROP COLUMN "city",
DROP COLUMN "state",
ADD COLUMN     "addressComplement" VARCHAR(255),
ADD COLUMN     "addressNumber" INTEGER,
ADD COLUMN     "addressProofUrl" VARCHAR(255),
ADD COLUMN     "birthdate" VARCHAR(10),
ADD COLUMN     "cityId" TEXT,
ADD COLUMN     "district" VARCHAR(255),
ADD COLUMN     "gender" VARCHAR(10),
ADD COLUMN     "street" VARCHAR(255),
ADD COLUMN     "zipcode" VARCHAR(10);

-- AddForeignKey
ALTER TABLE "Person" ADD CONSTRAINT "Person_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

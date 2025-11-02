/*
  Warnings:

  - You are about to drop the column `role` on the `Role` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `Role` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `Role` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Role` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Role_role_key";

-- AlterTable
ALTER TABLE "Role" RENAME COLUMN "role" to "name";

ALTER TABLE "Role" ADD COLUMN "code" TEXT NOT NULL default '';

UPDATE  "Role" SET "code" = 'publisher', "name" = 'Conteudista' where "name" = 'Admin';
UPDATE  "Role" SET "code" = 'admin', "name" = 'Admin' where "name" = 'SuperAdmin';
UPDATE  "Role" SET "code" = 'user', "name" = 'Usuário' where "name" = 'Default';

-- CreateIndex
CREATE UNIQUE INDEX "Role_code_key" ON "Role"("code");

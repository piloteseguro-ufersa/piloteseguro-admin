-- AlterTable
ALTER TABLE "Person" ADD COLUMN     "accident" BOOLEAN;

-- AlterTable
ALTER TABLE "Role" ALTER COLUMN "code" SET DEFAULT 'user';

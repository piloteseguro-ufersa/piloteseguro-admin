ALTER TABLE IF EXISTS "Score" RENAME TO "DeprecatedScore";

ALTER TABLE "DeprecatedScore" RENAME CONSTRAINT "Score_pkey" TO "DeprecatedScore_pkey";
ALTER TABLE "DeprecatedScore" RENAME CONSTRAINT "Score_userId_fkey" TO "DeprecatedScore_userId_fkey";
ALTER TABLE "DeprecatedScore" RENAME CONSTRAINT "Score_questionId_fkey" TO "DeprecatedScore_questionId_fkey";
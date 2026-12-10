-- AlterTable
ALTER TABLE "User" ADD COLUMN "uiLanguage" TEXT;

-- Existing users: their first language was never recorded, so keep the one they last opened
UPDATE "User" SET "uiLanguage" = "lastLanguageCode";

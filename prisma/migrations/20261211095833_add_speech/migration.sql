-- CreateTable
CREATE TABLE "SpeechClip" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "audio" BLOB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "SpeechUsage" (
    "month" TEXT NOT NULL PRIMARY KEY,
    "credits" INTEGER NOT NULL DEFAULT 0,
    "warningSentAt" DATETIME,
    "limitSentAt" DATETIME
);

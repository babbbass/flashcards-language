-- AlterTable
ALTER TABLE "ReviewState" ADD COLUMN "lastRating" TEXT;

-- Backfill from the answers already given: SQLite takes "rating" from the row holding MAX("reviewedAt")
UPDATE "ReviewState"
SET "lastRating" = "latest"."rating"
FROM (
    SELECT "reviewStateId", "rating", MAX("reviewedAt")
    FROM "ReviewLog"
    GROUP BY "reviewStateId"
) AS "latest"
WHERE "latest"."reviewStateId" = "ReviewState"."id";

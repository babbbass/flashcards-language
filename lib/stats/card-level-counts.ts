import "server-only";
import { requireUser } from "@/lib/auth/current-user";
import { cardsInReview } from "@/lib/cards/visibility";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import type { CardLevelCounts } from "@/lib/stats/card-levels";

/**
 * Cards of a language per category (last answer given), in one grouped query. Cards never
 * answered are left out. Apart from `getLanguageStats`, which runs on every page for the badges.
 */
export const getCardLevelCounts = async (code: LanguageCode) => {
  const user = await requireUser();
  const groups = await prisma.reviewState.groupBy({
    by: ["lastRating"],
    where: { lastRating: { not: null }, userCard: cardsInReview(user.id, code) },
    _count: { _all: true },
  });

  const levels: CardLevelCounts = { AGAIN: 0, HARD: 0, GOOD: 0, EASY: 0 };
  for (const { lastRating, _count } of groups) {
    if (lastRating) {
      levels[lastRating] = _count._all;
    }
  }
  return levels;
};

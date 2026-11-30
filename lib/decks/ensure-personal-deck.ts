import "server-only";
import { PERSONAL_DECK_NAME, personalDeckSlug } from "@/lib/decks/personal";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import { isUniqueConstraintError } from "@/lib/prisma-errors";

/**
 * The user's personal deck for a language, created on their first card.
 * `@@unique([ownerId, languageCode])` guarantees a single one: when two first cards are
 * saved at the same time, the losing request re-reads the deck the other one created.
 */
export const ensurePersonalDeck = async (userId: string, code: LanguageCode) => {
  const where = { ownerId_languageCode: { ownerId: userId, languageCode: code } };
  const existingDeck = await prisma.deck.findUnique({ where, select: { id: true } });
  if (existingDeck) {
    return existingDeck;
  }

  try {
    return await prisma.deck.create({
      data: {
        languageCode: code,
        ownerId: userId,
        slug: personalDeckSlug(userId),
        name: PERSONAL_DECK_NAME,
      },
      select: { id: true },
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return prisma.deck.findUniqueOrThrow({ where, select: { id: true } });
    }
    throw error;
  }
};

import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth/current-user";
import { inboxCards, learningCards, skippedCards, visibleDecks } from "@/lib/cards/visibility";
import { deckUrlSlug } from "@/lib/decks/personal";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";

/** Where each card of a deck stands for the user, in display order. */
export const DECK_STATUSES = ["learning", "new", "skipped"] as const;

export type DeckStatus = (typeof DECK_STATUSES)[number];

/** Visible cards per deck matching a filter: one grouped query, deck id → count. */
const countByDeck = async (where: Prisma.CardWhereInput) => {
  const groups = await prisma.card.groupBy({ by: ["deckId"], where, _count: { _all: true } });
  return new Map(groups.map(({ deckId, _count }) => [deckId, _count._all]));
};

/**
 * Decks of a language visible to the user (their personal deck first, then the catalog by
 * name), each with where its cards stand: learning, still in the Inbox (new) or skipped.
 * The three counts add up to the deck size: every visible card is in exactly one of them.
 */
export const getDecks = async (code: LanguageCode) => {
  const user = await requireUser();

  const [decks, learning, newCards, skipped] = await Promise.all([
    prisma.deck.findMany({
      where: visibleDecks(user.id, code),
      select: { id: true, slug: true, name: true, description: true, ownerId: true },
      orderBy: { name: "asc" },
    }),
    countByDeck(learningCards(user.id, code)),
    countByDeck(inboxCards(user.id, code)),
    countByDeck(skippedCards(user.id, code)),
  ]);

  return decks
    .map(({ ownerId, slug, ...deck }) => {
      const progress: Record<DeckStatus, number> = {
        learning: learning.get(deck.id) ?? 0,
        new: newCards.get(deck.id) ?? 0,
        skipped: skipped.get(deck.id) ?? 0,
      };
      return {
        ...deck,
        slug: deckUrlSlug({ slug, ownerId }),
        isPersonal: ownerId !== null,
        progress,
        total: progress.learning + progress.new + progress.skipped,
      };
    })
    .toSorted((a, b) => Number(b.isPersonal) - Number(a.isPersonal));
};

export type DeckSummary = Awaited<ReturnType<typeof getDecks>>[number];

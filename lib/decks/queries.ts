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

const DECK_FIELDS = {
  id: true,
  slug: true,
  name: true,
  description: true,
  ownerId: true,
} as const satisfies Prisma.DeckSelect;

type StoredDeck = { slug: string; ownerId: string | null };

/**
 * Shape shared by every deck list: URL slug (never the stored one, see lib/decks/personal),
 * a personal flag instead of the owner id, and the personal deck first (then by name).
 */
const toDeckList = <Deck extends StoredDeck>(decks: Deck[]) =>
  decks
    .map(({ slug, ownerId, ...deck }) => ({
      ...deck,
      slug: deckUrlSlug({ slug, ownerId }),
      isPersonal: ownerId !== null,
    }))
    .toSorted((a, b) => Number(b.isPersonal) - Number(a.isPersonal));

/** Visible cards per deck matching a filter: one grouped query, deck id → count. */
const countByDeck = async (where: Prisma.CardWhereInput) => {
  const groups = await prisma.card.groupBy({ by: ["deckId"], where, _count: { _all: true } });
  return new Map(groups.map(({ deckId, _count }) => [deckId, _count._all]));
};

/**
 * Decks of a language visible to the user with their size only (one query), for the home.
 * A catalog deck holds only catalog cards and a personal deck only its owner's cards,
 * so the plain card count is the number of cards the user can see.
 */
export const getDeckTotals = async (code: LanguageCode) => {
  const user = await requireUser();
  const decks = await prisma.deck.findMany({
    where: visibleDecks(user.id, code),
    select: { ...DECK_FIELDS, _count: { select: { cards: true } } },
    orderBy: { name: "asc" },
  });
  return toDeckList(decks.map(({ _count, ...deck }) => ({ ...deck, total: _count.cards })));
};

/**
 * Decks of a language visible to the user, each with where its cards stand: learning,
 * still in the Inbox (new) or skipped. The three counts add up to the deck size: every
 * visible card is in exactly one of them.
 */
export const getDecks = async (code: LanguageCode) => {
  const user = await requireUser();

  const [decks, learning, newCards, skipped] = await Promise.all([
    prisma.deck.findMany({
      where: visibleDecks(user.id, code),
      select: DECK_FIELDS,
      orderBy: { name: "asc" },
    }),
    countByDeck(learningCards(user.id, code)),
    countByDeck(inboxCards(user.id, code)),
    countByDeck(skippedCards(user.id, code)),
  ]);

  return toDeckList(
    decks.map((deck) => {
      const progress: Record<DeckStatus, number> = {
        learning: learning.get(deck.id) ?? 0,
        new: newCards.get(deck.id) ?? 0,
        skipped: skipped.get(deck.id) ?? 0,
      };
      return { ...deck, progress, total: progress.learning + progress.new + progress.skipped };
    }),
  );
};

export type DeckSummary = Awaited<ReturnType<typeof getDecks>>[number];

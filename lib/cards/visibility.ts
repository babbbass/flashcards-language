import type { Prisma } from "@/generated/prisma/client";
import type { LanguageCode } from "@/lib/languages";

/** The shared catalog plus what the user owns: cards or decks, whatever the language. */
export const ownedOrShared = (userId: string) => ({ OR: [{ ownerId: null }, { ownerId: userId }] });

/**
 * Cards of a language the user may see: the shared catalog plus their own private cards.
 * Single source of the rule for the counters, the Inbox list and the Inbox actions.
 */
export const visibleCards = (userId: string, code: LanguageCode) =>
  ({
    deck: { languageCode: code },
    ...ownedOrShared(userId),
  }) satisfies Prisma.CardWhereInput;

/** Decks of a language the user may see: the shared catalog plus their personal deck. */
export const visibleDecks = (userId: string, code: LanguageCode) =>
  ({
    languageCode: code,
    ...ownedOrShared(userId),
  }) satisfies Prisma.DeckWhereInput;

/** Visible cards still in the Inbox: the user has made no decision about them yet. */
export const inboxCards = (userId: string, code: LanguageCode) =>
  ({
    ...visibleCards(userId, code),
    userCards: { none: { userId } },
  }) satisfies Prisma.CardWhereInput;

/** Visible cards the user skipped (hidden from the Inbox, recoverable). */
export const skippedCards = (userId: string, code: LanguageCode) =>
  ({
    ...visibleCards(userId, code),
    userCards: { some: { userId, status: "SKIPPED" } },
  }) satisfies Prisma.CardWhereInput;

/** Visible cards the user chose to learn (to discover or in review). */
export const learningCards = (userId: string, code: LanguageCode) =>
  ({
    ...visibleCards(userId, code),
    userCards: { some: { userId, status: "LEARNING" } },
  }) satisfies Prisma.CardWhereInput;

/** Cards the user chose to learn whose discovery is still to do (shown in full once). */
export const cardsToDiscover = (userId: string, code: LanguageCode) =>
  ({
    userId,
    status: "LEARNING",
    discoveredAt: null,
    card: visibleCards(userId, code),
  }) satisfies Prisma.UserCardWhereInput;

/** Discovered cards: each has one `ReviewState` and comes back when it is due. */
export const cardsInReview = (userId: string, code: LanguageCode) =>
  ({
    userId,
    status: "LEARNING",
    discoveredAt: { not: null },
    card: visibleCards(userId, code),
  }) satisfies Prisma.UserCardWhereInput;

/** Waiting in the Review tab: the discoveries still to do plus the reviews whose date has come. */
export const cardsAwaitingReview = (userId: string, code: LanguageCode, now: Date) =>
  ({
    userId,
    status: "LEARNING",
    card: visibleCards(userId, code),
    OR: [
      { discoveredAt: null },
      { discoveredAt: { not: null }, reviewState: { due: { lte: now } } },
    ],
  }) satisfies Prisma.UserCardWhereInput;

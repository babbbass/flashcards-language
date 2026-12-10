import "server-only";
import { requireUser } from "@/lib/auth/current-user";
import { visibleCards, visibleDecks } from "@/lib/cards/visibility";
import { PERSONAL_DECK_SLUG, personalDeckSlug } from "@/lib/decks/personal";
import type { DeckStatus } from "@/lib/decks/progress";
import type { LanguageCode } from "@/lib/languages";
import { paginate } from "@/lib/pagination";
import { prisma } from "@/lib/prisma";

export const DECK_PAGE_SIZE = 8;

const STATUS_OF_DECISION = { LEARNING: "learning", SKIPPED: "skipped" } as const;

type Request = {
  /** Deck slug from the URL. */
  deck: string;
  /** Requested page (1-based); past the last page = the last page. */
  page: number;
};

/**
 * One deck the user can see, with one page of its cards and where each stands for them.
 * `null` when there is no such deck.
 */
export const getDeckCards = async (code: LanguageCode, { deck, page }: Request) => {
  const user = await requireUser();
  const found = await prisma.deck.findFirst({
    where: {
      ...visibleDecks(user.id, code),
      // `my-cards` in the URL is the user's own deck (see lib/decks/personal)
      slug: deck === PERSONAL_DECK_SLUG ? personalDeckSlug(user.id) : deck,
    },
    select: {
      id: true,
      name: true,
      description: true,
      ownerId: true,
      _count: { select: { cards: true } },
    },
  });

  if (!found) {
    return null;
  }

  const total = found._count.cards;
  const { skip, ...pagination } = paginate(page, total, DECK_PAGE_SIZE);
  const cards = await prisma.card.findMany({
    where: { ...visibleCards(user.id, code), deckId: found.id },
    select: {
      id: true,
      term: true,
      translation: true,
      phonetic: true,
      userCards: { where: { userId: user.id }, select: { status: true } },
    },
    // The order the cards were added; the id keeps pages stable when dates tie
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    skip,
    take: DECK_PAGE_SIZE,
  });

  return {
    name: found.name,
    description: found.description,
    isPersonal: found.ownerId !== null,
    total,
    cards: cards.map(({ userCards: [decision], ...card }) => {
      // No decision yet: the card is still in the Inbox
      const status: DeckStatus = decision ? STATUS_OF_DECISION[decision.status] : "new";
      return { ...card, status };
    }),
    pagination,
    nativeLanguage: user.nativeLanguage,
  };
};

export type DeckCards = NonNullable<Awaited<ReturnType<typeof getDeckCards>>>;

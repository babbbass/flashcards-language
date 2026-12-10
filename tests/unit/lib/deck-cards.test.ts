/** @jest-environment node */
import { DECK_PAGE_SIZE, getDeckCards } from "@/lib/decks/deck-cards";

const mockFindDeck = jest.fn();
const mockFindCards = jest.fn();

jest.mock("@/lib/auth/current-user", () => ({
  requireUser: async () => ({ id: "user_1", nativeLanguage: "fr" }),
}));
jest.mock("@/lib/prisma", () => ({
  prisma: {
    deck: { findFirst: (query: unknown) => mockFindDeck(query) },
    card: { findMany: (query: unknown) => mockFindCards(query) },
  },
}));

const card = (id: string, decision: "LEARNING" | "SKIPPED" | null) => ({
  id,
  term: id,
  translation: id,
  phonetic: null,
  userCards: decision ? [{ status: decision }] : [],
});

beforeEach(() => {
  jest.resetAllMocks();
  mockFindDeck.mockResolvedValue({
    id: "deck_1",
    name: "Greetings",
    description: null,
    ownerId: null,
    _count: { cards: 20 },
  });
  mockFindCards.mockResolvedValue([
    card("hello", "LEARNING"),
    card("bye", "SKIPPED"),
    card("thanks", null),
  ]);
});

describe("getDeckCards", () => {
  it("reads one page of 8 cards, each with where it stands", async () => {
    const deck = await getDeckCards("en", { deck: "greetings", page: 2 });

    expect(mockFindCards).toHaveBeenCalledWith(
      expect.objectContaining({ skip: DECK_PAGE_SIZE, take: 8 }),
    );
    expect(deck?.pagination).toEqual({ page: 2, pageCount: 3 });
    expect(deck?.cards.map(({ status }) => status)).toEqual(["learning", "skipped", "new"]);
  });

  it("shows the last page when asked for one past it", async () => {
    const deck = await getDeckCards("en", { deck: "greetings", page: 99 });

    expect(deck?.pagination.page).toBe(3);
  });

  it("maps `my-cards` to the user's own deck", async () => {
    await getDeckCards("en", { deck: "my-cards", page: 1 });

    expect(mockFindDeck).toHaveBeenCalledWith(
      expect.objectContaining({ where: expect.objectContaining({ slug: "my-cards-user_1" }) }),
    );
  });

  it("answers null for a deck the user cannot see", async () => {
    mockFindDeck.mockResolvedValue(null);

    expect(await getDeckCards("en", { deck: "unknown", page: 1 })).toBeNull();
    expect(mockFindCards).not.toHaveBeenCalled();
  });
});

import type { LanguageCode } from "@/lib/languages";
import { tabHref } from "@/lib/navigation/tabs";

/** Query string of a deck's page: `?deck=greetings&page=2`. */
export const DECK_PARAMS = { deck: "deck", page: "page" } as const;

/**
 * Page listing the cards of a deck, under the Decks tab. The deck is a query param, not a
 * route segment: an unknown segment would make everything reading the route suspend,
 * the tab bar included (Cache Components).
 */
export const deckHref = (code: LanguageCode, deckSlug: string, page = 1) => {
  const params = new URLSearchParams({ [DECK_PARAMS.deck]: deckSlug });
  if (page > 1) {
    params.set(DECK_PARAMS.page, String(page));
  }
  return `${tabHref(code, { segment: "decks" })}/cards?${params}`;
};

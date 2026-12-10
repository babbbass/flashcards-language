import type { LanguageCode } from "@/lib/languages";

/**
 * The user's personal deck ("My cards"), one per user and language.
 *
 * Stored slug: `my-cards-<userId>`, because `Deck.slug` is unique per language and every
 * user has their own. URL slug: plain `my-cards` for everyone, so the Clerk user id never
 * shows up in a link, the browser history or the server logs. The server maps it back,
 * since a user only ever sees their own personal deck.
 */
export const PERSONAL_DECK_SLUG = "my-cards";

/** Name stored in the database; the UI shows the dictionary's `decks.personal` instead. */
export const PERSONAL_DECK_NAME = "My cards";

/** Slug stored in the database for a user's personal deck. */
export const personalDeckSlug = (userId: string) => `${PERSONAL_DECK_SLUG}-${userId}`;

/** Catalog decks must not use the personal deck's slug, nor its stored prefix. */
export const isReservedDeckSlug = (slug: string) =>
  slug === PERSONAL_DECK_SLUG || slug.startsWith(`${PERSONAL_DECK_SLUG}-`);

/** Slug of a deck in URLs: the catalog slug, or `my-cards` for the personal deck. */
export const deckUrlSlug = ({ slug, ownerId }: { slug: string; ownerId: string | null }) =>
  ownerId === null ? slug : PERSONAL_DECK_SLUG;

/**
 * Name shown for a deck: the personal deck is named by the dictionary (`decks.personal`),
 * so it follows the interface language whatever name is stored in the database.
 */
export const deckDisplayName = (
  deck: { name: string; isPersonal: boolean },
  personalDeckName: string,
) => (deck.isPersonal ? personalDeckName : deck.name);

/**
 * `lang` of a deck's name and description (WCAG 3.1.2): catalog decks are written in the
 * language studied; the personal deck is named by the interface, so it inherits the page's.
 */
export const deckContentLang = (deck: { isPersonal: boolean }, code: LanguageCode) =>
  deck.isPersonal ? undefined : code;

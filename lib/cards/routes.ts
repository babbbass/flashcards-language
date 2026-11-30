import type { LanguageCode } from "@/lib/languages";
import { tabHref } from "@/lib/navigation/tabs";

/** The "Add card" form lives under the Decks tab: the card goes into the personal deck. */
export const addCardHref = (code: LanguageCode) => `${tabHref(code, { segment: "decks" })}/new`;

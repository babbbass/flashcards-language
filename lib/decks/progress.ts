/** Where each card of a deck stands for the user, in display order. */
export const DECK_STATUSES = ["learning", "new", "skipped"] as const;

export type DeckStatus = (typeof DECK_STATUSES)[number];

export type DeckProgressCounts = Record<DeckStatus, number>;

/** One color per status, from the language's flag palette. */
export const DECK_STATUS_COLORS: Record<DeckStatus, string> = {
  learning: "bg-primary",
  new: "bg-accent",
  skipped: "bg-muted",
};

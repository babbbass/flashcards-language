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

export type DeckProgressSegment = {
  status: DeckStatus;
  label: string;
  count: number;
  /** Share of the deck, in percent (0 for an empty deck). */
  share: number;
  colorClass: string;
};

/**
 * Everything the progress chart needs per status, computed once and shared by the bar
 * and its legend so both always show the same statuses, colors and numbers.
 */
export const deckProgressSegments = (
  counts: DeckProgressCounts,
  total: number,
  labels: Record<DeckStatus, string>,
): DeckProgressSegment[] =>
  DECK_STATUSES.map((status) => ({
    status,
    label: labels[status],
    count: counts[status],
    share: total > 0 ? (counts[status] / total) * 100 : 0,
    colorClass: DECK_STATUS_COLORS[status],
  }));

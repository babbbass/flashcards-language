import { DeckProgressBar } from "@/components/decks/deck-progress-bar";
import { DeckProgressLegend } from "@/components/decks/deck-progress-legend";
import { type DeckProgressCounts, deckProgressSegments } from "@/lib/decks/progress";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";

type Props = {
  uiLocale: UiLocale;
  progress: DeckProgressCounts;
  total: number;
};

/**
 * Where the cards of a deck stand, as a small chart: a stacked bar (decorative) and its
 * legend, which carries the actual numbers for everyone, screen readers included.
 * The `<figure>` is named by its caption: a `<dl>` has no ARIA role that can take a name.
 */
export const DeckProgress = ({ uiLocale, progress, total }: Props) => {
  const progressStrings = getDictionary(uiLocale).decks.progress;
  const segments = deckProgressSegments(progress, total, progressStrings);

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="sr-only">{progressStrings.label}</figcaption>
      <DeckProgressBar segments={segments} />
      <DeckProgressLegend segments={segments} />
    </figure>
  );
};

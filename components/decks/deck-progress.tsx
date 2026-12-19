import { ProgressBar } from "@/components/progress/progress-bar";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { DECK_STATUS_COLORS, DECK_STATUSES, type DeckProgressCounts } from "@/lib/decks/progress";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { progressSegments } from "@/lib/progress-segments";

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
  const segments = progressSegments({
    keys: DECK_STATUSES,
    counts: progress,
    total,
    labels: progressStrings,
    colors: DECK_STATUS_COLORS,
  });

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="sr-only">{progressStrings.label}</figcaption>
      <ProgressBar segments={segments} />
      <ProgressLegend segments={segments} />
    </figure>
  );
};

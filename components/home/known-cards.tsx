import { KnownCardsTotal } from "@/components/home/known-cards-total";
import { ProgressBar } from "@/components/progress/progress-bar";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { progressSegments } from "@/lib/progress-segments";
import { GRADES } from "@/lib/review/scheduler";
import { CARD_LEVEL_COLORS, type CardLevelCounts, cardLevelTotals } from "@/lib/stats/card-levels";

type Props = {
  uiLocale: UiLocale;
  levels: CardLevelCounts;
};

/** How many cards the user knows, and how well: one category per answer button of the review. */
export const KnownCards = ({ uiLocale, levels }: Props) => {
  const knownStrings = getDictionary(uiLocale).home.known;
  const { known, studied } = cardLevelTotals(levels);
  const segments = progressSegments({
    keys: GRADES,
    counts: levels,
    total: studied,
    labels: knownStrings.levels,
    colors: CARD_LEVEL_COLORS,
  });

  return (
    <section
      aria-labelledby="known-title"
      className="border-ink bg-card shadow-brutal flex flex-col gap-4 rounded-2xl border-3 p-6"
    >
      <KnownCardsTotal uiLocale={uiLocale} titleId="known-title" known={known} studied={studied} />
      {studied > 0 && (
        <>
          <ProgressBar segments={segments} />
          <ProgressLegend segments={segments} />
        </>
      )}
    </section>
  );
};

import { DECK_STATUSES, type DeckStatus, type DeckSummary } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";
import { cn } from "@/lib/utils";

type Props = {
  code: LanguageCode;
  progress: DeckSummary["progress"];
  total: DeckSummary["total"];
};

/** One color per status, from the language's flag palette. */
const STATUS_COLORS: Record<DeckStatus, string> = {
  learning: "bg-primary",
  new: "bg-accent",
  skipped: "bg-muted",
};

/**
 * Where the cards of a deck stand: a stacked bar (decorative) and its legend, which carries
 * the actual numbers for everyone, screen readers included.
 */
export const DeckProgress = ({ code, progress, total }: Props) => {
  const t = getDictionary(code).decks.progress;

  return (
    <div className="flex flex-col gap-2">
      <div
        aria-hidden="true"
        className="border-ink bg-card flex h-4 overflow-hidden rounded-full border-2"
      >
        {total > 0 &&
          DECK_STATUSES.map(
            (status) =>
              progress[status] > 0 && (
                <span
                  key={status}
                  className={cn(STATUS_COLORS[status], "border-ink not-last:border-r-2")}
                  style={{ width: `${(progress[status] / total) * 100}%` }}
                />
              ),
          )}
      </div>
      <dl aria-label={t.label} className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {DECK_STATUSES.map((status) => (
          <div key={status} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(STATUS_COLORS[status], "border-ink size-3 rounded-full border-2")}
            />
            <dt>{t[status]}</dt>
            <dd className="font-bold tabular-nums">{progress[status]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

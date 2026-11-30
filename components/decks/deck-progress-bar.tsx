import type { DeckProgressSegment } from "@/lib/decks/progress";
import { cn } from "@/lib/utils";

type Props = {
  segments: DeckProgressSegment[];
};

/** Stacked bar of a deck's progress. Decorative: the legend carries the numbers. */
export const DeckProgressBar = ({ segments }: Props) => (
  <div
    aria-hidden="true"
    className="border-ink bg-card flex h-4 overflow-hidden rounded-full border-2"
  >
    {segments
      .filter((segment) => segment.count > 0)
      .map((segment) => (
        <span
          key={segment.status}
          className={cn(segment.colorClass, "border-ink not-last:border-r-2")}
          style={{ width: `${segment.share}%` }}
        />
      ))}
  </div>
);

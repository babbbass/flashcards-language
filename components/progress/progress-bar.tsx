import type { ProgressSegment } from "@/lib/progress-segments";
import { cn } from "@/lib/utils";

type Props = {
  segments: ProgressSegment[];
};

/** Stacked bar of a progress chart. Decorative: the legend carries the numbers. */
export const ProgressBar = ({ segments }: Props) => (
  <div
    aria-hidden="true"
    className="border-ink bg-card flex h-4 overflow-hidden rounded-full border-2"
  >
    {segments
      .filter((segment) => segment.count > 0)
      .map((segment) => (
        <span
          key={segment.key}
          className={cn(segment.colorClass, "border-ink not-last:border-r-2")}
          style={{ width: `${segment.share}%` }}
        />
      ))}
  </div>
);

import type { ProgressSegment } from "@/lib/progress-segments";
import { cn } from "@/lib/utils";

type Props = {
  segments: ProgressSegment[];
};

/** Legend of the progress bar: one label → count pair per segment, empty ones included. */
export const ProgressLegend = ({ segments }: Props) => (
  <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
    {segments.map((segment) => (
      <div key={segment.key} className="flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className={cn(segment.colorClass, "border-ink size-3 rounded-full border-2")}
        />
        <dt>{segment.label}</dt>
        <dd className="font-bold tabular-nums">{segment.count}</dd>
      </div>
    ))}
  </dl>
);

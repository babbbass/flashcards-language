/** One colored part of a progress chart: the bar and its legend read the same list. */
export type ProgressSegment<Key extends string = string> = {
  key: Key;
  label: string;
  count: number;
  /** Share of the total, in percent (0 when the total is 0). */
  share: number;
  colorClass: string;
};

type SegmentsInput<Key extends string> = {
  /** Display order. */
  keys: readonly Key[];
  counts: Record<Key, number>;
  total: number;
  labels: Record<Key, string>;
  colors: Record<Key, string>;
};

/**
 * Everything a progress chart needs per part, computed once and shared by the bar and its
 * legend so both always show the same parts, colors and numbers.
 */
export const progressSegments = <Key extends string>({
  keys,
  counts,
  total,
  labels,
  colors,
}: SegmentsInput<Key>): ProgressSegment<Key>[] =>
  keys.map((key) => ({
    key,
    label: labels[key],
    count: counts[key],
    share: total > 0 ? (counts[key] / total) * 100 : 0,
    colorClass: colors[key],
  }));

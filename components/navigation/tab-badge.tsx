type Props = {
  count: number;
  /** Screen-reader wording after the number ("items"). */
  label: string;
};

/** Pill on a tab: over the icon on mobile, at the end of the row in the sidebar. */
export const TabBadge = ({ count, label }: Props) => (
  <span className="border-ink bg-accent text-accent-foreground absolute top-0.5 right-1 min-w-5 rounded-full border-2 px-1 text-center text-xs leading-4 md:static md:ml-auto">
    {count}
    <span className="sr-only"> {label}</span>
  </span>
);

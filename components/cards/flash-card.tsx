import type { ReactNode } from "react";

type Props = {
  /** Small label above the content ("New card"). */
  eyebrow?: string;
  children: ReactNode;
};

/** The big card of the study screens (discovery, review). */
export const FlashCard = ({ eyebrow, children }: Props) => (
  <article className="border-ink bg-card shadow-brutal-lg flex min-h-60 flex-col items-center justify-center gap-4 rounded-3xl border-3 p-4 text-center sm:min-h-72 sm:gap-5 sm:p-10">
    {eyebrow && (
      <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">{eyebrow}</p>
    )}
    {children}
  </article>
);

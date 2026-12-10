import type { ReactNode } from "react";
import type { Feedback } from "@/hooks/use-action-feedback";
import { cn } from "@/lib/utils";

type Props = {
  /** Outcome of the actions, announced in a status line (omit when the bar has none). */
  feedback?: Feedback | null;
  /**
   * Nothing to offer and nothing to say: the bar leaves the screen, so it hides nothing.
   * It stays in the page, for its status line to be announced when it speaks.
   */
  idle?: boolean;
  children: ReactNode;
};

/** Sticky bar of actions under a list or a card, within thumb reach. */
export const ActionBar = ({ feedback, idle = false, children }: Props) => (
  // Above the fixed tab bar on mobile, at the bottom of the window on desktop
  <div
    className={
      idle
        ? "sr-only"
        : "border-ink bg-card shadow-brutal sticky bottom-[calc(6.5rem+env(safe-area-inset-bottom))] flex flex-wrap items-center gap-3 rounded-2xl border-3 p-3 md:bottom-6"
    }
  >
    {children}
    {feedback !== undefined && (
      <p
        role="status"
        className={cn(
          "w-full text-sm font-bold empty:hidden",
          feedback?.kind === "error" && "text-destructive",
        )}
      >
        {feedback?.text}
      </p>
    )}
  </div>
);

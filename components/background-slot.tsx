import { type ReactNode, Suspense } from "react";
import { SilentBoundary } from "@/components/silent-boundary";

type Props = {
  children: ReactNode;
};

/**
 * A secondary part of a layout that reads the database (a counter, a write): it streams in on
 * its own without delaying the page, and if it fails it stays empty instead of taking the page
 * down (`error.tsx` does not cover the layout of its own segment).
 */
export const BackgroundSlot = ({ children }: Props) => (
  <SilentBoundary>
    <Suspense fallback={null}>{children}</Suspense>
  </SilentBoundary>
);

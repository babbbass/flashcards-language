import type { LanguageCode } from "@/lib/languages";

/**
 * How many cards of each language left a review session in this browser tab. The review page
 * counts them and the tab bar badge (in the layout, out of the page's reach) subtracts them
 * from the server's number, so it goes down at each answer without asking the server.
 */
const totals = new Map<LanguageCode, number>();
const listeners = new Set<() => void>();

const total = (code: LanguageCode) => totals.get(code) ?? 0;

export const finishedCards = {
  add: (code: LanguageCode) => {
    totals.set(code, total(code) + 1);
    for (const listener of listeners) {
      listener();
    }
  },
  total,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

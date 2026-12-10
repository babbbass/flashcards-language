/**
 * How many cards left a review session in this browser tab. The review page counts them and
 * the tab bar badge (in the layout, out of the page's reach) subtracts them from the server's
 * number, so it goes down at each answer without asking the server.
 */
let total = 0;
const listeners = new Set<() => void>();

export const finishedCards = {
  add: () => {
    total += 1;
    for (const listener of listeners) {
      listener();
    }
  },
  total: () => total,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

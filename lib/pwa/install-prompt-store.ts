/** Chrome's event offering to install the app (not part of the DOM typings). */
export type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

const isInstallPromptEvent = (event: Event): event is InstallPromptEvent =>
  "prompt" in event && typeof event.prompt === "function";

let deferredPrompt: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

const setDeferredPrompt = (promptEvent: InstallPromptEvent | null) => {
  deferredPrompt = promptEvent;
  for (const listener of listeners) {
    listener();
  }
};

// Listening as soon as the module loads: the browser fires the event once, possibly before
// any component has mounted
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    if (isInstallPromptEvent(event)) {
      // Keeps the browser's own banner away: our pop-up asks instead
      event.preventDefault();
      setDeferredPrompt(event);
    }
  });
  window.addEventListener("appinstalled", () => setDeferredPrompt(null));
}

/** The pending install offer, as an external store (`useSyncExternalStore`). */
export const installPromptStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  get: () => deferredPrompt,
  /** An offer can only be used once. */
  clear: () => setDeferredPrompt(null),
};

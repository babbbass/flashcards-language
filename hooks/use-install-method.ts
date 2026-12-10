"use client";

import { useSyncExternalStore } from "react";
import { isInstalledApp, isIos } from "@/lib/pwa/install-platform";
import { installPromptStore } from "@/lib/pwa/install-prompt-store";

/** The platform never changes while the page is open: nothing to subscribe to. */
const subscribeToNothing = () => () => {};

const readPlatform = () => {
  if (isInstalledApp()) {
    return "installed";
  }
  return isIos() ? "ios" : "other";
};

/**
 * How the app can be installed from this page: `native` (the browser installs it on a click,
 * through `install`) or `ios` (the user does it from the Share menu). `null`: the app is
 * already installed, or the browser does not offer it (also the answer on the server).
 */
const useInstallMethod = () => {
  const deferredPrompt = useSyncExternalStore(
    installPromptStore.subscribe,
    installPromptStore.get,
    () => null,
  );
  const platform = useSyncExternalStore(subscribeToNothing, readPlatform, () => null);

  const install = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      installPromptStore.clear();
    }
  };

  const isInstallable = platform === "ios" || platform === "other";
  const method =
    isInstallable && deferredPrompt ? "native" : platform === "ios" ? ("ios" as const) : null;

  return { method, install };
};

export default useInstallMethod;

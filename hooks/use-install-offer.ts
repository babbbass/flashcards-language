"use client";

import { useEffect, useState } from "react";
import useInstallMethod from "@/hooks/use-install-method";
import { isInstallSnoozed, snoozeInstall } from "@/lib/pwa/install-snooze";

/** Lets the user look around before being asked anything. */
export const INSTALL_OFFER_DELAY_IN_MILLISECONDS = 5000;

/**
 * Whether to interrupt the user with an install offer, and how (see `useInstallMethod`).
 * `null` method: nothing to offer, the user said "later", or it is too early.
 */
const useInstallOffer = () => {
  const { method, install } = useInstallMethod();
  const [isTime, setIsTime] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isInstallSnoozed()) {
      return;
    }
    const timer = setTimeout(() => setIsTime(true), INSTALL_OFFER_DELAY_IN_MILLISECONDS);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    snoozeInstall();
    setIsDismissed(true);
  };

  return {
    method: isTime && !isDismissed ? method : null,
    install: async () => {
      await install();
      // Accepted or not, the browser has asked: do not ask again for a while
      dismiss();
    },
    dismiss,
  };
};

export default useInstallOffer;

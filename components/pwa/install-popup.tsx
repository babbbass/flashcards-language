"use client";

import { useSelectedLayoutSegments } from "next/navigation";
import { useId } from "react";
import IosInstallSteps from "@/components/pwa/ios-install-steps";
import { Button } from "@/components/ui/button";
import useInstallOffer from "@/hooks/use-install-offer";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  strings: Dictionary["install"];
};

/** Screens where the user is busy, with controls at the bottom that the pop-up would cover. */
const BUSY_SCREENS = new Set(["review", "inbox", "decks/new"]);

/**
 * Offers to install the app, a few seconds in, when it is not installed. Not modal: it sits
 * above the tab bar and takes no focus.
 */
const InstallPopup = ({ strings }: Props) => {
  const { method, install, dismiss } = useInstallOffer();
  const screen = useSelectedLayoutSegments().join("/");
  const titleId = useId();

  if (!method || BUSY_SCREENS.has(screen)) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className="border-ink bg-card shadow-brutal-lg motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:fade-in fixed inset-x-4 bottom-[calc(6.5rem+env(safe-area-inset-bottom))] z-20 flex flex-col gap-3 rounded-2xl border-3 p-4 md:right-6 md:bottom-6 md:left-auto md:w-96"
    >
      <h2 id={titleId} className="text-xl">
        {strings.title}
      </h2>
      <p className="text-muted-foreground text-sm">{strings.text}</p>
      {method === "ios" && <IosInstallSteps strings={strings.iosSteps} />}
      <div className="flex justify-end gap-3">
        <Button variant="outline" size="lg" onClick={dismiss}>
          {strings.later}
        </Button>
        {method === "native" && (
          <Button size="lg" onClick={install}>
            {strings.confirm}
          </Button>
        )}
      </div>
    </div>
  );
};

export default InstallPopup;

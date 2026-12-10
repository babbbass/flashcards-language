"use client";

import { Download } from "lucide-react";
import { ProfileSection } from "@/components/profile/profile-section";
import IosInstallSteps from "@/components/pwa/ios-install-steps";
import { Button } from "@/components/ui/button";
import useInstallMethod from "@/hooks/use-install-method";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  strings: Dictionary["install"];
};

/**
 * Installing from the profile, whenever the user wants, including after closing the pop-up.
 * Absent when the app is already installed or the browser cannot install it.
 */
const InstallSection = ({ strings }: Props) => {
  const { method, install } = useInstallMethod();

  if (!method) {
    return null;
  }

  return (
    <ProfileSection id="install" title={strings.title}>
      <p className="text-muted-foreground text-sm">{strings.text}</p>
      {method === "ios" ? (
        <IosInstallSteps strings={strings.iosSteps} />
      ) : (
        <Button size="lg" className="self-start" onClick={install}>
          <Download aria-hidden="true" data-icon="inline-start" />
          {strings.confirm}
        </Button>
      )}
    </ProfileSection>
  );
};

export default InstallSection;

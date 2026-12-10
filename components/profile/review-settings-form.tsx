"use client";

import { startTransition, useActionState, useState } from "react";
import { ReviewDirectionField } from "@/components/profile/review-direction-field";
import { SettingsStatus } from "@/components/profile/settings-status";
import { TimeZoneField } from "@/components/profile/time-zone-field";
import { UiLanguageField } from "@/components/profile/ui-language-field";
import { Button } from "@/components/ui/button";
import type { Direction } from "@/generated/prisma/enums";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { saveReviewSettings } from "@/lib/profile/actions";
import type { DirectionOption } from "@/lib/profile/direction-options";
import { REVIEW_SETTINGS_INITIAL_STATE } from "@/lib/profile/settings-state";
import type { UiLanguageOption } from "@/lib/profile/ui-language-options";

type Props = {
  uiLanguages: UiLanguageOption[];
  savedUiLanguage: UiLocale;
  directions: DirectionOption[];
  savedDirection: Direction;
  savedTimeZone: string;
  timeZones: string[];
  strings: Dictionary["profile"]["form"];
};

/**
 * The user's settings, saved together. What the user picked stays on screen whatever the
 * outcome: the action is dispatched from `onSubmit`, because React resets a form after its
 * `action`, which sends a `<select>` back to its first option even when it is controlled.
 */
export const ReviewSettingsForm = ({
  uiLanguages,
  savedUiLanguage,
  directions,
  savedDirection,
  savedTimeZone,
  timeZones,
  strings,
}: Props) => {
  const [state, formAction, pending] = useActionState(
    saveReviewSettings,
    REVIEW_SETTINGS_INITIAL_STATE,
  );
  const [uiLanguage, setUiLanguage] = useState(savedUiLanguage);
  const [direction, setDirection] = useState(savedDirection);
  const [timeZone, setTimeZone] = useState(savedTimeZone);
  // What the last submission sent: once a field moves away from it, its outcome no longer
  // describes what is on screen ("Settings saved" over unsaved changes), so it is hidden
  const [submitted, setSubmitted] = useState({ uiLanguage, direction, timeZone });
  const isAsSubmitted =
    uiLanguage === submitted.uiLanguage &&
    direction === submitted.direction &&
    timeZone === submitted.timeZone;

  return (
    <form
      // Still the form's action before hydration; `onSubmit` takes over afterwards
      action={formAction}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setSubmitted({ uiLanguage, direction, timeZone });
        startTransition(() => formAction(formData));
      }}
      className="flex flex-col gap-6"
    >
      <UiLanguageField
        options={uiLanguages}
        value={uiLanguage}
        onChange={setUiLanguage}
        strings={strings.uiLanguage}
      />
      <ReviewDirectionField
        options={directions}
        value={direction}
        onChange={setDirection}
        strings={strings.direction}
      />
      <TimeZoneField
        timeZones={timeZones}
        value={timeZone}
        onChange={setTimeZone}
        strings={strings.timeZone}
      />
      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? strings.pending : strings.submit}
      </Button>
      <SettingsStatus status={isAsSubmitted ? state.status : "idle"} strings={strings} />
    </form>
  );
};

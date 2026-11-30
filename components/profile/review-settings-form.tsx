"use client";

import { useActionState, useState } from "react";
import { ReviewDirectionField } from "@/components/profile/review-direction-field";
import { SettingsStatus } from "@/components/profile/settings-status";
import { TimeZoneField } from "@/components/profile/time-zone-field";
import { Button } from "@/components/ui/button";
import type { Direction } from "@/generated/prisma/enums";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { saveReviewSettings } from "@/lib/profile/actions";
import type { DirectionOption } from "@/lib/profile/direction-options";
import { REVIEW_SETTINGS_INITIAL_STATE } from "@/lib/profile/settings-state";

type Props = {
  directions: DirectionOption[];
  savedDirection: Direction;
  savedTimeZone: string;
  timeZones: string[];
  strings: Dictionary["profile"]["form"];
};

/**
 * Review settings, saved together. The fields are controlled: what the user picked stays
 * on screen whatever the outcome (React only resets uncontrolled fields after an action).
 */
export const ReviewSettingsForm = ({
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
  const [direction, setDirection] = useState(savedDirection);
  const [timeZone, setTimeZone] = useState(savedTimeZone);
  // What the last submission sent: once a field moves away from it, its outcome no longer
  // describes what is on screen ("Settings saved" over unsaved changes), so it is hidden
  const [submitted, setSubmitted] = useState({ direction, timeZone });
  const isAsSubmitted = direction === submitted.direction && timeZone === submitted.timeZone;

  return (
    <form
      action={formAction}
      onSubmit={() => setSubmitted({ direction, timeZone })}
      className="flex flex-col gap-6"
    >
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

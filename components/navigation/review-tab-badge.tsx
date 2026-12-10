"use client";

import { useState, useSyncExternalStore } from "react";
import { TabBadge } from "@/components/navigation/tab-badge";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";
import { finishedCards } from "@/lib/review/finished-cards";

type Props = {
  code: LanguageCode;
  /** Cards waiting according to the server… */
  count: number;
  /** …and when it counted them: a newer count replaces what was subtracted from the old one. */
  countedAt: number;
};

/** The Review tab's counter, going down as cards are finished. */
export const ReviewTabBadge = ({ code, count, countedAt }: Props) => {
  const finished = useSyncExternalStore(
    finishedCards.subscribe,
    () => finishedCards.total(code),
    () => 0,
  );
  const [baseline, setBaseline] = useState({ countedAt, finished });
  if (baseline.countedAt !== countedAt) {
    setBaseline({ countedAt, finished });
  }
  const remaining =
    baseline.countedAt === countedAt ? count - (finished - baseline.finished) : count;

  return remaining > 0 ? (
    <TabBadge count={remaining} label={getDictionary(code).nav.items(remaining)} />
  ) : null;
};

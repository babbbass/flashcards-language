"use client";

import { useState, useSyncExternalStore } from "react";
import { TabBadge } from "@/components/navigation/tab-badge";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { finishedCards } from "@/lib/review/finished-cards";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  serverWaitingCount: number;
  serverCountedAt: number;
};

export const ReviewTabBadge = ({ code, uiLocale, serverWaitingCount, serverCountedAt }: Props) => {
  const finishedTotal = useSyncExternalStore(
    finishedCards.subscribe,
    () => finishedCards.total(code),
    () => 0,
  );
  const [baseline, setBaseline] = useState({ serverCountedAt, finishedTotal });
  const isNewServerCount = baseline.serverCountedAt !== serverCountedAt;
  if (isNewServerCount) {
    setBaseline({ serverCountedAt, finishedTotal });
  }
  const finishedSinceServerCount = isNewServerCount ? 0 : finishedTotal - baseline.finishedTotal;
  const remainingCount = serverWaitingCount - finishedSinceServerCount;

  return remainingCount > 0 ? (
    <TabBadge count={remainingCount} label={getDictionary(uiLocale).nav.items(remainingCount)} />
  ) : null;
};

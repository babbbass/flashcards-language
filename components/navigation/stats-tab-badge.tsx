import { ReviewTabBadge } from "@/components/navigation/review-tab-badge";
import { TabBadge } from "@/components/navigation/tab-badge";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { getLanguageStats } from "@/lib/stats/language-stats";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  stat: "inbox" | "toReview";
};

/** A tab's counter, read from the language stats. Nothing to show at zero. */
export const StatsTabBadge = async ({ code, uiLocale, stat }: Props) => {
  const stats = await getLanguageStats(code);
  const count = stats[stat];

  if (stat === "toReview") {
    return (
      <ReviewTabBadge
        code={code}
        uiLocale={uiLocale}
        serverWaitingCount={count}
        serverCountedAt={stats.countedAt}
      />
    );
  }
  return count > 0 ? (
    <TabBadge count={count} label={getDictionary(uiLocale).nav.items(count)} />
  ) : null;
};

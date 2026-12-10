import { ReviewTabBadge } from "@/components/navigation/review-tab-badge";
import { TabBadge } from "@/components/navigation/tab-badge";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";
import { getLanguageStats } from "@/lib/stats/language-stats";

type Props = {
  code: LanguageCode;
  stat: "inbox" | "toReview";
};

/** A tab's counter, read from the language stats. Nothing to show at zero. */
export const StatsTabBadge = async ({ code, stat }: Props) => {
  const stats = await getLanguageStats(code);
  const count = stats[stat];

  if (stat === "toReview") {
    return (
      <ReviewTabBadge code={code} serverWaitingCount={count} serverCountedAt={stats.countedAt} />
    );
  }
  return count > 0 ? <TabBadge count={count} label={getDictionary(code).nav.items(count)} /> : null;
};

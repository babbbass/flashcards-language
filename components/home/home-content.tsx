import { DeckList } from "@/components/home/deck-list";
import { HeroCard } from "@/components/home/hero-card";
import { KnownCards } from "@/components/home/known-cards";
import { StreakWeek } from "@/components/home/streak-week";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";
import { getCardLevelCounts } from "@/lib/stats/card-level-counts";
import { getLanguageStats } from "@/lib/stats/language-stats";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/** Data part of the language home: streak of the week, the next thing to do, the cards known, the decks. */
export const HomeContent = async ({ language, uiLocale }: Props) => {
  const [stats, levels] = await Promise.all([
    getLanguageStats(language.code),
    getCardLevelCounts(language.code),
  ]);

  return (
    <>
      <StreakWeek uiLocale={uiLocale} streak={stats.streak} week={stats.week} />
      <HeroCard
        code={language.code}
        uiLocale={uiLocale}
        inbox={stats.inbox}
        toReview={stats.toReview}
      />
      <KnownCards uiLocale={uiLocale} levels={levels} />
      <DeckList code={language.code} uiLocale={uiLocale} />
    </>
  );
};

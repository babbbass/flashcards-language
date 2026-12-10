import { DeckList } from "@/components/home/deck-list";
import { HeroCard } from "@/components/home/hero-card";
import { StreakWeek } from "@/components/home/streak-week";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";
import { getLanguageStats } from "@/lib/stats/language-stats";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/** Data part of the language home: streak of the week, the next thing to do, the decks. */
export const HomeContent = async ({ language, uiLocale }: Props) => {
  const stats = await getLanguageStats(language.code);

  return (
    <>
      <StreakWeek uiLocale={uiLocale} streak={stats.streak} week={stats.week} />
      <HeroCard
        code={language.code}
        uiLocale={uiLocale}
        inbox={stats.inbox}
        toReview={stats.toReview}
      />
      <DeckList code={language.code} uiLocale={uiLocale} />
    </>
  );
};

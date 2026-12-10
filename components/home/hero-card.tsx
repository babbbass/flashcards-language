import Link from "next/link";
import { Button } from "@/components/ui/button";
import { type Dictionary, getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { TABS, type TabKey, tabHref } from "@/lib/navigation/tabs";
import type { LanguageStats } from "@/lib/stats/language-stats";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  inbox: LanguageStats["inbox"];
  toReview: LanguageStats["toReview"];
};

type NextAction = {
  eyebrow: string;
  title: string;
  cta: string;
  tab: TabKey;
} | null;

/** The single most useful thing to do now: review first, then learn new cards. */
const nextAction = (
  heroStrings: Dictionary["home"]["hero"],
  { inbox, toReview }: Pick<Props, "inbox" | "toReview">,
): NextAction => {
  if (toReview > 0) {
    return { ...heroStrings.review, title: heroStrings.review.title(toReview), tab: "review" };
  }
  if (inbox > 0) {
    return { ...heroStrings.inbox, title: heroStrings.inbox.title(inbox), tab: "inbox" };
  }
  return null;
};

/** Big call-to-action card at the top of the language home. */
export const HeroCard = ({ code, uiLocale, inbox, toReview }: Props) => {
  const heroStrings = getDictionary(uiLocale).home.hero;
  const action = nextAction(heroStrings, { inbox, toReview });

  if (!action) {
    return (
      <section className="border-ink bg-card shadow-brutal flex flex-col gap-2 rounded-2xl border-3 p-6">
        <h2 className="text-2xl">{heroStrings.caughtUp.title}</h2>
        <p className="text-muted-foreground">{heroStrings.caughtUp.text}</p>
      </section>
    );
  }

  const tab = TABS.find(({ key }) => key === action.tab);

  return (
    <section className="border-ink bg-primary text-primary-foreground shadow-brutal flex flex-col gap-5 rounded-2xl border-3 p-6">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-bold tracking-widest uppercase opacity-90">{action.eyebrow}</p>
        <h2 className="text-3xl">{action.title}</h2>
      </div>
      {tab?.built ? (
        <Button
          size="lg"
          variant="accent"
          nativeButton={false}
          render={<Link href={tabHref(code, tab)} />}
        >
          {action.cta}
        </Button>
      ) : (
        <Button size="lg" variant="accent" disabled>
          {action.cta} · {heroStrings.soon}
        </Button>
      )}
    </section>
  );
};

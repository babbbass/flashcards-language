import type { ReactNode } from "react";
import { BackgroundSlot } from "@/components/background-slot";
import { LanguageHeader } from "@/components/language-header";
import { StatsTabBadge } from "@/components/navigation/stats-tab-badge";
import { TabBar } from "@/components/navigation/tab-bar";
import InstallPopup from "@/components/pwa/install-popup";
import { RememberLanguage } from "@/components/remember-language";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";

type Props = {
  language: Language;
  uiLocale: UiLocale;
  children: ReactNode;
};

/**
 * Frame of every page inside a language. `data-lang` switches the subtree to the
 * language's flag palette (app/globals.css). Tab bar at the bottom on mobile, sidebar on desktop.
 * The tab bar is a client component: it gets ready-made strings, not the dictionary.
 *
 * The frame awaits nothing, so it is prerendered and painted at once. What needs the database
 * (the badges, the last language) streams into its own slot and never holds the page back.
 */
export const LanguageShell = ({ language, uiLocale, children }: Props) => {
  const dictionary = getDictionary(uiLocale);

  return (
    <div data-lang={language.code} className="flex flex-1 flex-col md:flex-row">
      <BackgroundSlot>
        <RememberLanguage code={language.code} uiLocale={uiLocale} />
      </BackgroundSlot>
      <TabBar
        language={language}
        badges={{
          inbox: (
            <BackgroundSlot>
              <StatsTabBadge code={language.code} uiLocale={uiLocale} stat="inbox" />
            </BackgroundSlot>
          ),
          review: (
            <BackgroundSlot>
              <StatsTabBadge code={language.code} uiLocale={uiLocale} stat="toReview" />
            </BackgroundSlot>
          ),
        }}
        strings={{
          nav: dictionary.nav.label,
          comingSoon: dictionary.nav.comingSoon,
          switchLanguage: dictionary.language.change(language.nativeName),
          tabs: dictionary.nav.tabs,
        }}
      />
      {/*
        Mobile: bottom padding keeps content clear of the fixed tab bar.
        Desktop: top padding (56px + the page's own 24px) puts the first line of every page
        level with the first tab (Home), below the flag (24px margin + 40px + 16px list padding).
      */}
      <div className="relative flex flex-1 flex-col pb-28 md:order-last md:pt-14 md:pb-0">
        <LanguageHeader language={language} uiLocale={uiLocale} />
        {children}
      </div>
      <InstallPopup strings={dictionary.install} />
    </div>
  );
};

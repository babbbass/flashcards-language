import { UserButton } from "@clerk/nextjs";
import { LanguageSwitchLink } from "@/components/language-switch-link";
import QuickAddLink from "@/components/quick-add-link";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/**
 * Top bar inside a language. Mobile: the flag (back to the picker), then "add a card" and the
 * account menu. Desktop: the flag lives in the sidebar, the other two stay, floating top-right
 * so the page content starts at the very top, level with the sidebar.
 */
export const LanguageHeader = ({ language, uiLocale }: Props) => {
  const dictionary = getDictionary(uiLocale);

  return (
    <header className="flex items-center justify-between p-4 sm:px-6 md:absolute md:top-6 md:right-6 md:p-0">
      <LanguageSwitchLink
        language={language}
        label={dictionary.language.change(language.nativeName)}
        className="md:hidden"
      />
      <div className="ml-auto flex items-center gap-3">
        <QuickAddLink code={language.code} label={dictionary.addCard.open} />
        <UserButton />
      </div>
    </header>
  );
};

import { capitalize, languageName } from "@/lib/i18n/language-names";
import { UI_LOCALES } from "@/lib/i18n/ui-locales";

/** The interface languages, each named in itself so anyone can find their own. */
export const uiLanguageOptions = () =>
  UI_LOCALES.map((locale) => ({
    value: locale,
    label: capitalize(languageName(locale, locale), locale),
  }));

export type UiLanguageOption = ReturnType<typeof uiLanguageOptions>[number];

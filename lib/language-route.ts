import { notFound } from "next/navigation";
import { UI_LOCALES } from "@/lib/i18n/ui-locales";
import { LANGUAGES, type Language } from "@/lib/languages";

/** Every interface language × language studied, prerendered at build time. */
export const languageStaticParams = () =>
  UI_LOCALES.flatMap((uiLocale) => LANGUAGES.map(({ code }) => ({ uiLocale, lang: code })));

/** The language of a `[lang]` URL segment, if it is one we teach. */
export const findLanguage = (lang: string) => LANGUAGES.find(({ code }) => code === lang);

/** Resolves the `[lang]` URL segment to its language, or renders the 404 page. */
export const languageFromParam = (lang: string): Language => {
  const language = findLanguage(lang);
  if (!language) {
    notFound();
  }
  return language;
};

export const languageHref = (code: Language["code"]) => `/${code}`;
export const LANGUAGE_PICKER_HREF = "/languages";

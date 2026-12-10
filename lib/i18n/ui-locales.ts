import { LANGUAGE_CODES, type LanguageCode } from "@/lib/languages";

/**
 * Languages the interface can speak: every language the app teaches, plus French.
 * Distinct from `LanguageCode`: there is no French course, so no `/fr` universe.
 */
export type UiLocale = LanguageCode | "fr";

export const UI_LOCALES: readonly UiLocale[] = [...LANGUAGE_CODES, "fr"];

export const isUiLocale = (value: string): value is UiLocale =>
  UI_LOCALES.some((locale) => locale === value);

/** The interface locale of a `[uiLocale]` URL segment; `fallback` if it is not one. */
export const resolveUiLocale = (value: string, fallback: UiLocale) =>
  isUiLocale(value) ? value : fallback;

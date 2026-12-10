import type { LanguageCode } from "@/lib/languages";

/**
 * Languages the interface can speak: every language the app teaches, plus French.
 * Distinct from `LanguageCode`: there is no French course, so no `/fr` universe.
 */
export type UiLocale = LanguageCode | "fr";

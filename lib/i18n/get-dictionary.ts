import { type Dictionary, en } from "@/lib/i18n/dictionaries/en";
import { es } from "@/lib/i18n/dictionaries/es";
import { fr } from "@/lib/i18n/dictionaries/fr";
import type { UiLocale } from "@/lib/i18n/ui-locales";

/**
 * UI strings per interface language. Typed as a Record over UiLocale: adding a language
 * without its dictionary fails the typecheck.
 */
const DICTIONARIES: Record<UiLocale, Dictionary> = { en, es, fr };

export const getDictionary = (locale: UiLocale) => DICTIONARIES[locale];

export type { Dictionary };

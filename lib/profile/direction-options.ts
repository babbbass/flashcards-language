import { Direction } from "@/generated/prisma/enums";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { capitalize, languageName } from "@/lib/i18n/language-names";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";

/** One choice of the "card direction" setting, worded for the UI (ready-made strings). */
export type DirectionOption = {
  value: Direction;
  /** "Español → Francés": what is shown first → what is recalled. */
  title: string;
  description: string;
};

/**
 * The two card directions, worded in the interface language with the names of the language
 * studied and the user's own. FORWARD = language studied → native language.
 */
export const directionOptions = (
  code: LanguageCode,
  nativeLanguage: string,
  uiLocale: UiLocale,
) => {
  const target = languageName(code, uiLocale);
  const native = languageName(nativeLanguage, uiLocale);
  const describe = getDictionary(uiLocale).profile.directions;
  const titles: Record<Direction, string> = {
    FORWARD: `${capitalize(target, uiLocale)} → ${capitalize(native, uiLocale)}`,
    REVERSE: `${capitalize(native, uiLocale)} → ${capitalize(target, uiLocale)}`,
  };

  return Object.values(Direction).map(
    (direction): DirectionOption => ({
      value: direction,
      title: titles[direction],
      description: describe[direction](target, native),
    }),
  );
};

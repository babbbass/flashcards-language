import { Direction } from "@/generated/prisma/enums";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { capitalize, languageName } from "@/lib/i18n/language-names";
import type { Language } from "@/lib/languages";

/** One choice of the "card direction" setting, worded for the UI (ready-made strings). */
export type DirectionOption = {
  value: Direction;
  /** "Español → Francés": what is shown first → what is recalled. */
  title: string;
  description: string;
};

/**
 * The two card directions, worded in the language studied (immersion) with the names of the
 * language studied and the user's own. FORWARD = language studied → native language.
 */
export const directionOptions = (language: Language, nativeLanguage: string) => {
  const locale = language.ttsLocale;
  const target = languageName(language.code, locale);
  const native = languageName(nativeLanguage, locale);
  const describe = getDictionary(language.code).profile.directions;
  const titles: Record<Direction, string> = {
    FORWARD: `${capitalize(target, locale)} → ${capitalize(native, locale)}`,
    REVERSE: `${capitalize(native, locale)} → ${capitalize(target, locale)}`,
  };

  return Object.values(Direction).map(
    (direction): DirectionOption => ({
      value: direction,
      title: titles[direction],
      description: describe[direction](target, native),
    }),
  );
};

import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { languageName } from "@/lib/i18n/language-names";

type FormStrings = Dictionary["addCard"]["form"];

/** Names the user's language on the two translation fields: "Translation (French)". */
export const withNativeLanguageLabels = (
  strings: FormStrings,
  nativeLanguage: string,
  locale: string,
): FormStrings => {
  const nativeName = languageName(nativeLanguage, locale);
  const { translation, exampleTranslation } = strings.fields;

  return {
    ...strings,
    fields: {
      ...strings.fields,
      translation: `${translation} (${nativeName})`,
      exampleTranslation: `${exampleTranslation} (${nativeName})`,
    },
  };
};

/** Name of a language in a UI locale: ("fr", "es-ES") → "francés", ("fr", "en-GB") → "French". */
export const languageName = (code: string, locale: string) =>
  new Intl.DisplayNames([locale], { type: "language" }).of(code) ?? code;

/** First letter in upper case, for a name standing alone ("francés" → "Francés"). */
export const capitalize = (text: string, locale: string) =>
  text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);

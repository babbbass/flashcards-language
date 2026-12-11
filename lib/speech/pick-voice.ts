/** Some Android browsers write "en_GB" instead of "en-GB". */
const normalize = (locale: string) => locale.replace("_", "-").toLowerCase();

const languageOf = (locale: string) => normalize(locale).split("-")[0];

/**
 * The installed voice that reads a locale best: same region first, otherwise any voice of
 * the same language. `undefined`: none installed, the browser then chooses from `lang`.
 */
export const pickVoice = <Voice extends { lang: string }>(voices: Voice[], locale: string) =>
  voices.find((voice) => normalize(voice.lang) === normalize(locale)) ??
  voices.find((voice) => languageOf(voice.lang) === languageOf(locale));

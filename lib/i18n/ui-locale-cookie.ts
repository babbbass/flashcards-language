import { UI_LOCALE_COOKIE } from "@/lib/i18n/ui-locale-routing";
import type { UiLocale } from "@/lib/i18n/ui-locales";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** The interface-language cookie: its `name=value` pair, and the string that sets it. */
export const uiLocaleCookie = (locale: UiLocale) => {
  const pair = `${UI_LOCALE_COOKIE}=${locale}`;
  return { pair, header: `${pair}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax` };
};

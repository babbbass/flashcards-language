import { SIGN_IN_URL, SIGN_UP_URL } from "@/lib/auth/routes";
import { isUiLocale } from "@/lib/i18n/ui-locales";
import { isLanguageCode } from "@/lib/languages";

/** Cookie holding the interface language the user chose. */
export const UI_LOCALE_COOKIE = "ui-locale";

/**
 * Internal route of a language page: `/es/review` is served by `app/[uiLocale]/[lang]`, as
 * `/fr/es/review` for a French interface. Without a valid choice, the interface speaks the
 * language studied. `null` for every URL outside a language (nothing to rewrite).
 */
export const uiLocaleRewritePath = (pathname: string, chosenLocale: string | undefined) => {
  const [, lang = ""] = pathname.split("/");
  if (!isLanguageCode(lang)) {
    return null;
  }
  const uiLocale = chosenLocale && isUiLocale(chosenLocale) ? chosenLocale : lang;
  return `/${uiLocale}${pathname}`;
};

/**
 * Public URL of an address with something in front of the language (`/fr/es/review`,
 * `/zz/es`): the interface segment is internal, and the route would otherwise accept any
 * value there. `null` when there is nothing to remove.
 */
export const publicLanguagePath = (pathname: string) => {
  const [, prefix = "", lang = "", ...rest] = pathname.split("/");
  const isAuthPage = [SIGN_IN_URL, SIGN_UP_URL].includes(`/${prefix}`);
  if (isAuthPage || isLanguageCode(prefix) || !isLanguageCode(lang)) {
    return null;
  }
  return ["", lang, ...rest].join("/");
};

import { UiLocaleSync } from "@/components/ui-locale-sync";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { rememberLanguage } from "@/lib/user/remember-language";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
};

/**
 * Records the language being studied so `/` reopens it next time, and keeps the browser on
 * the user's interface language.
 *
 * This is a write during render, on purpose (direct `/es` visits count too). It is safe only
 * because it runs in the dynamic part of the route, which Partial Prefetching never prefetches.
 * Do NOT enable full prefetching (`prefetch={true}`) on links to `/[lang]`: merely showing
 * those links would then record languages the user never opened.
 */
export const RememberLanguage = async ({ code, uiLocale }: Props) => {
  const chosenLocale = await rememberLanguage(code);
  return <UiLocaleSync chosenLocale={chosenLocale} renderedLocale={uiLocale} />;
};

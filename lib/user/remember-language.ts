import "server-only";
import { requireUser } from "@/lib/auth/current-user";
import { resolveUiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";

/**
 * Stores the language the user is studying, so `/` reopens it next time. The first one ever
 * opened also becomes the interface language, which then only changes from the profile.
 * Writes only when something changed (visiting pages of the same language costs a read).
 *
 * Returns the user's interface language.
 */
export const rememberLanguage = async (code: LanguageCode) => {
  const user = await requireUser();
  const uiLanguage = resolveUiLocale(user.uiLanguage ?? code, code);
  if (user.lastLanguageCode !== code || user.uiLanguage !== uiLanguage) {
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLanguageCode: code, uiLanguage },
    });
  }
  return uiLanguage;
};

import { AddCardForm } from "@/components/add-card/add-card-form";
import { requireUser } from "@/lib/auth/current-user";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { languageName } from "@/lib/i18n/language-names";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { inboxHref } from "@/lib/inbox/views";
import type { Language } from "@/lib/languages";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/**
 * Data part of the "Add card" page: the form gets ready-made strings and the user's native
 * language, which the translation fields declare.
 */
export const AddCardContent = async ({ language, uiLocale }: Props) => {
  const { nativeLanguage } = await requireUser();

  return (
    <AddCardForm
      code={language.code}
      nativeLanguage={nativeLanguage}
      inboxHref={inboxHref(language.code, { view: "new" })}
      nativeLanguageName={languageName(nativeLanguage, uiLocale)}
      strings={getDictionary(uiLocale).addCard.form}
    />
  );
};

import { AddCardForm } from "@/components/add-card/add-card-form";
import { requireUser } from "@/lib/auth/current-user";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { languageName } from "@/lib/i18n/language-names";
import { inboxHref } from "@/lib/inbox/views";
import type { Language } from "@/lib/languages";

type Props = {
  language: Language;
};

/**
 * Data part of the "Add card" page: the form gets ready-made strings and the user's native
 * language, which the translation fields declare.
 */
export const AddCardContent = async ({ language }: Props) => {
  const { nativeLanguage } = await requireUser();

  return (
    <AddCardForm
      code={language.code}
      nativeLanguage={nativeLanguage}
      inboxHref={inboxHref(language.code, { view: "new" })}
      nativeLanguageName={languageName(nativeLanguage, language.ttsLocale)}
      strings={getDictionary(language.code).addCard.form}
    />
  );
};

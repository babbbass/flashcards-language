import { Suspense } from "react";
import { AddCardLink } from "@/components/decks/add-card-link";
import { DecksContent } from "@/components/decks/decks-content";
import { DecksSkeleton } from "@/components/decks/decks-skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { resolveUiLocale } from "@/lib/i18n/ui-locales";
import { languageFromParam } from "@/lib/language-route";

type Props = PageProps<"/[uiLocale]/[lang]/decks">;

/**
 * Decks: every deck of the language the user can see, with where its cards stand, and the
 * way in to add one's own cards. The language is checked BEFORE the Suspense boundary
 * (real 404 status); the decks stream in, so the tab opens instantly.
 */
const DecksPage = async ({ params }: Props) => {
  const { lang, uiLocale } = await params;
  const language = languageFromParam(lang);
  const interfaceLocale = resolveUiLocale(uiLocale, language.code);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl">{getDictionary(interfaceLocale).decks.title}</h1>
        <AddCardLink code={language.code} uiLocale={interfaceLocale} />
      </div>
      <Suspense fallback={<DecksSkeleton />}>
        <DecksContent code={language.code} uiLocale={interfaceLocale} />
      </Suspense>
    </main>
  );
};

export default DecksPage;

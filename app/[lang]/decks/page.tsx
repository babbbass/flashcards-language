import { Suspense } from "react";
import { DecksContent } from "@/components/decks/decks-content";
import { DecksSkeleton } from "@/components/decks/decks-skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { languageFromParam } from "@/lib/language-route";

type Props = PageProps<"/[lang]/decks">;

/**
 * Decks: every deck of the language the user can see, with where its cards stand.
 * The language is checked BEFORE the Suspense boundary (real 404 status); the decks
 * stream in, so the tab opens instantly.
 */
const DecksPage = async ({ params }: Props) => {
  const language = languageFromParam((await params).lang);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6">
      <h1 className="text-4xl">{getDictionary(language.code).decks.title}</h1>
      <Suspense fallback={<DecksSkeleton />}>
        <DecksContent code={language.code} />
      </Suspense>
    </main>
  );
};

export default DecksPage;

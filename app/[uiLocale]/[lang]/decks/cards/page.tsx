import { Suspense } from "react";
import DeckCardsContent from "@/components/decks/deck-cards-content";
import { DecksSkeleton } from "@/components/decks/decks-skeleton";
import { resolveUiLocale } from "@/lib/i18n/ui-locales";
import { languageFromParam } from "@/lib/language-route";

type Props = PageProps<"/[uiLocale]/[lang]/decks/cards">;

/**
 * The cards of one deck (`?deck=<slug>&page=<n>`). The language is checked BEFORE the
 * Suspense boundary (real 404 status); the search params and the cards are read inside it.
 */
const DeckCardsPage = async ({ params, searchParams }: Props) => {
  const { lang, uiLocale } = await params;
  const language = languageFromParam(lang);
  const interfaceLocale = resolveUiLocale(uiLocale, language.code);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6">
      <Suspense fallback={<DecksSkeleton />}>
        <DeckCardsContent
          code={language.code}
          uiLocale={interfaceLocale}
          searchParams={searchParams}
        />
      </Suspense>
    </main>
  );
};

export default DeckCardsPage;

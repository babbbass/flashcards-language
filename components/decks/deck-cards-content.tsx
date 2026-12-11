import { notFound } from "next/navigation";
import DeckCardRow from "@/components/decks/deck-card-row";
import DeckCardsHeader from "@/components/decks/deck-cards-header";
import Pagination from "@/components/pagination";
import { getDeckCards } from "@/lib/decks/deck-cards";
import { DECK_PARAMS, deckHref } from "@/lib/decks/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { firstValue, parsePage } from "@/lib/pagination";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  searchParams: PageProps<"/[uiLocale]/[lang]/decks/cards">["searchParams"];
};

/** Data part of a deck's page: its header, then one page of its cards. */
const DeckCardsContent = async ({ code, uiLocale, searchParams }: Props) => {
  const params = await searchParams;
  const slug = firstValue(params[DECK_PARAMS.deck]);
  const page = parsePage(firstValue(params[DECK_PARAMS.page]));
  const deck = slug ? await getDeckCards(code, { deck: slug, page }) : null;

  if (!slug || !deck) {
    notFound();
  }

  const decksStrings = getDictionary(uiLocale).decks;

  return (
    <>
      <DeckCardsHeader code={code} uiLocale={uiLocale} deck={deck} total={deck.total} />
      {deck.cards.length === 0 ? (
        <p className="border-ink bg-card shadow-brutal rounded-2xl border-3 p-6 text-lg font-bold">
          {decksStrings.emptyDeck}
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {deck.cards.map((card) => (
            <DeckCardRow
              key={card.id}
              card={card}
              code={code}
              nativeLanguage={deck.nativeLanguage}
              statusLabel={decksStrings.cardStatus[card.status]}
              listenLabel={decksStrings.listen.term}
            />
          ))}
        </ul>
      )}
      <Pagination
        uiLocale={uiLocale}
        {...deck.pagination}
        hrefOf={(target) => deckHref(code, slug, target)}
      />
    </>
  );
};

export default DeckCardsContent;

import DeckTitleLink from "@/components/decks/deck-title-link";
import { deckContentLang } from "@/lib/decks/personal";
import type { DeckSummary } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  deck: DeckSummary;
  /** Id of the heading, which names the whole deck card. */
  titleId: string;
};

/** Top of a deck card: name, number of cards, description. */
export const DeckCardHeader = ({ code, uiLocale, deck, titleId }: Props) => {
  const decksStrings = getDictionary(uiLocale).decks;

  return (
    <header className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={titleId} className="text-2xl">
          <DeckTitleLink
            code={code}
            uiLocale={uiLocale}
            deck={deck}
            className="after:rounded-2xl"
          />
        </h2>
        <span className="shrink-0 text-sm font-bold tabular-nums">
          {decksStrings.cards(deck.total)}
        </span>
      </div>
      {deck.description && (
        <p lang={deckContentLang(deck, code)} className="text-muted-foreground">
          {deck.description}
        </p>
      )}
    </header>
  );
};

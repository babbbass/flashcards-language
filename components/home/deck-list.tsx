import Link from "next/link";
import DeckTitleLink from "@/components/decks/deck-title-link";
import { deckContentLang } from "@/lib/decks/personal";
import { getDeckTotals } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { tabHref } from "@/lib/navigation/tabs";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
};

/** Decks of the language with their size; each opens its page. */
export const DeckList = async ({ code, uiLocale }: Props) => {
  const decks = await getDeckTotals(code);
  const dictionary = getDictionary(uiLocale);

  return (
    <section aria-labelledby="decks-title" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="decks-title" className="text-xl">
          {dictionary.decks.title}
        </h2>
        {decks.length > 0 && (
          <Link
            href={tabHref(code, { segment: "decks" })}
            className="text-sm font-bold underline-offset-4 hover:underline"
          >
            {dictionary.home.seeAll}
          </Link>
        )}
      </div>
      {decks.length === 0 ? (
        <p className="text-muted-foreground">{dictionary.decks.empty}</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {decks.map((deck) => (
            <li
              key={deck.id}
              className="border-ink bg-card shadow-brutal-sm hover:bg-muted relative flex flex-col gap-1 rounded-xl border-2 p-4"
            >
              <span className="font-heading text-lg">
                <DeckTitleLink
                  code={code}
                  uiLocale={uiLocale}
                  deck={deck}
                  className="after:rounded-xl"
                />
              </span>
              {deck.description && (
                <span lang={deckContentLang(deck, code)} className="text-muted-foreground text-sm">
                  {deck.description}
                </span>
              )}
              <span className="text-xs font-bold">{dictionary.decks.cards(deck.total)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

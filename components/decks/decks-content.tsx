import { DeckCard } from "@/components/decks/deck-card";
import { getDecks } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
};

/** Data part of the Decks tab: one card per deck, the user's own deck first. */
export const DecksContent = async ({ code, uiLocale }: Props) => {
  const decks = await getDecks(code);

  if (decks.length === 0) {
    return (
      <p className="border-ink bg-card shadow-brutal rounded-2xl border-3 p-6 text-lg font-bold">
        {getDictionary(uiLocale).decks.empty}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {decks.map((deck) => (
        <li key={deck.id}>
          <DeckCard code={code} uiLocale={uiLocale} deck={deck} />
        </li>
      ))}
    </ul>
  );
};

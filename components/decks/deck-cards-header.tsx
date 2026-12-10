import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { deckContentLang, deckDisplayName } from "@/lib/decks/personal";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { tabHref } from "@/lib/navigation/tabs";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  deck: { name: string; description: string | null; isPersonal: boolean };
  total: number;
};

/** Top of a deck's page: the way back to the decks, then its name, description and size. */
const DeckCardsHeader = ({ code, uiLocale, deck, total }: Props) => {
  const decksStrings = getDictionary(uiLocale).decks;
  const contentLang = deckContentLang(deck, code);

  return (
    <header className="flex flex-col gap-2">
      <Link
        href={tabHref(code, { segment: "decks" })}
        className="focus-visible:ring-ring/50 flex w-fit items-center gap-1 rounded-md text-sm font-bold underline-offset-4 outline-none hover:underline focus-visible:ring-4"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
        {decksStrings.title}
      </Link>
      <h1 lang={contentLang} className="text-4xl">
        {deckDisplayName(deck, decksStrings.personal)}
      </h1>
      {deck.description && (
        <p lang={contentLang} className="text-muted-foreground">
          {deck.description}
        </p>
      )}
      <p className="text-sm font-bold tabular-nums">{decksStrings.cards(total)}</p>
    </header>
  );
};

export default DeckCardsHeader;

import Link from "next/link";
import { deckContentLang, deckDisplayName } from "@/lib/decks/personal";
import { deckHref } from "@/lib/decks/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";
import { cn } from "@/lib/utils";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  deck: { slug: string; name: string; isPersonal: boolean };
  /** Corner rounding of the surrounding card, for the focus ring. */
  className: string;
};

/**
 * The deck's name, linking to its page. The link stretches over the closest `relative`
 * ancestor, so the whole card is clickable while the link keeps a short accessible name.
 * Other controls of the card need `relative z-10` to stay above it.
 */
const DeckTitleLink = ({ code, uiLocale, deck, className }: Props) => (
  <Link
    href={deckHref(code, deck.slug)}
    lang={deckContentLang(deck, code)}
    className={cn(
      "focus-visible:after:ring-ring/50 outline-none after:absolute after:inset-0 focus-visible:after:ring-4",
      className,
    )}
  >
    {deckDisplayName(deck, getDictionary(uiLocale).decks.personal)}
  </Link>
);

export default DeckTitleLink;

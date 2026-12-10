import { DeckCardHeader } from "@/components/decks/deck-card-header";
import { DeckProgress } from "@/components/decks/deck-progress";
import { SortNewCardsLink } from "@/components/decks/sort-new-cards-link";
import type { DeckSummary } from "@/lib/decks/queries";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  deck: DeckSummary;
};

/**
 * One deck of the Decks tab: header (name, size), progress, and a shortcut to sort its new
 * cards in the Inbox. A click anywhere else opens the deck. The heading names the card for
 * assistive technologies.
 */
export const DeckCard = ({ code, uiLocale, deck }: Props) => {
  const titleId = `deck-${deck.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="border-ink bg-card shadow-brutal hover:bg-muted relative isolate flex flex-col gap-4 rounded-2xl border-3 p-5"
    >
      <DeckCardHeader code={code} uiLocale={uiLocale} deck={deck} titleId={titleId} />
      <DeckProgress uiLocale={uiLocale} progress={deck.progress} total={deck.total} />
      <SortNewCardsLink code={code} uiLocale={uiLocale} deck={deck} />
    </article>
  );
};

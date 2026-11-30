import { DeckCardHeader } from "@/components/decks/deck-card-header";
import { DeckProgress } from "@/components/decks/deck-progress";
import { SortNewCardsLink } from "@/components/decks/sort-new-cards-link";
import type { DeckSummary } from "@/lib/decks/queries";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  deck: DeckSummary;
};

/**
 * One deck of the Decks tab: header (name, size), progress, and a shortcut to sort its new
 * cards in the Inbox. The heading names the card for assistive technologies.
 */
export const DeckCard = ({ code, deck }: Props) => {
  const titleId = `deck-${deck.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="border-ink bg-card shadow-brutal flex flex-col gap-4 rounded-2xl border-3 p-5"
    >
      <DeckCardHeader code={code} deck={deck} titleId={titleId} />
      <DeckProgress code={code} progress={deck.progress} total={deck.total} />
      <SortNewCardsLink code={code} deck={deck} />
    </article>
  );
};

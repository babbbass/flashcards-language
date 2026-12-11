import { CardSummary } from "@/components/cards/card-summary";
import SpeakButton from "@/components/cards/speak-button";
import type { DeckCards } from "@/lib/decks/deck-cards";
import { DECK_STATUS_COLORS } from "@/lib/decks/progress";
import type { LanguageCode } from "@/lib/languages";
import { cn } from "@/lib/utils";

type Props = {
  card: DeckCards["cards"][number];
  code: LanguageCode;
  nativeLanguage: string;
  /** Where the card stands, in words. */
  statusLabel: string;
  listenLabel: string;
};

/** One card of a deck's page, with where it stands for the user. */
const DeckCardRow = ({ card, code, nativeLanguage, statusLabel, listenLabel }: Props) => (
  <li className="border-ink bg-card shadow-brutal-sm flex items-center gap-3 rounded-xl border-2 p-4">
    <CardSummary
      card={card}
      code={code}
      nativeLanguage={nativeLanguage}
      termId={`term-${card.id}`}
    />
    <SpeakButton
      cardId={card.id}
      part="term"
      text={card.term}
      code={code}
      label={listenLabel}
      describedBy={`term-${card.id}`}
    />
    <span className="flex shrink-0 items-center gap-1.5 text-xs font-bold">
      <span
        aria-hidden="true"
        className={cn(DECK_STATUS_COLORS[card.status], "border-ink size-3 rounded-full border-2")}
      />
      {statusLabel}
    </span>
  </li>
);

export default DeckCardRow;

import Link from "next/link";
import { DeckProgress } from "@/components/decks/deck-progress";
import { Button } from "@/components/ui/button";
import type { DeckSummary } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { inboxHref } from "@/lib/inbox/views";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  deck: DeckSummary;
};

/**
 * One deck of the Decks tab: name, size, progress, and a shortcut to sort its new cards
 * (the Inbox filtered on this deck). The personal deck is named by the dictionary, so its
 * name follows the interface language whatever is stored in the database.
 */
export const DeckCard = ({ code, deck }: Props) => {
  const t = getDictionary(code).decks;
  const titleId = `deck-${deck.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="border-ink bg-card shadow-brutal flex flex-col gap-4 rounded-2xl border-3 p-5"
    >
      <header className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id={titleId} className="text-2xl">
            {deck.isPersonal ? t.personal : deck.name}
          </h2>
          <span className="shrink-0 text-sm font-bold tabular-nums">{t.cards(deck.total)}</span>
        </div>
        {deck.description && <p className="text-muted-foreground">{deck.description}</p>}
      </header>
      <DeckProgress code={code} progress={deck.progress} total={deck.total} />
      {deck.progress.new > 0 && (
        <Button
          variant="outline"
          className="self-start"
          nativeButton={false}
          render={<Link href={inboxHref(code, { view: "new", deck: deck.slug })} />}
        >
          {t.sortNew(deck.progress.new)}
        </Button>
      )}
    </article>
  );
};

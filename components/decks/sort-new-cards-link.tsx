import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { DeckSummary } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { inboxHref } from "@/lib/inbox/views";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  deck: Pick<DeckSummary, "slug" | "progress">;
};

/** Shortcut to the Inbox filtered on one deck. Hidden once the deck has no new card left. */
export const SortNewCardsLink = ({ code, deck }: Props) => {
  const newCardCount = deck.progress.new;

  if (newCardCount === 0) {
    return null;
  }

  return (
    <Button
      variant="outline"
      className="self-start"
      nativeButton={false}
      render={<Link href={inboxHref(code, { view: "new", deck: deck.slug })} />}
    >
      {getDictionary(code).decks.sortNew(newCardCount)}
    </Button>
  );
};

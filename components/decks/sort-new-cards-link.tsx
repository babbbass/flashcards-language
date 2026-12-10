import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { DeckSummary } from "@/lib/decks/queries";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { inboxHref } from "@/lib/inbox/views";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  deck: Pick<DeckSummary, "slug" | "progress">;
};

/** Shortcut to the Inbox filtered on one deck. Hidden once the deck has no new card left. */
export const SortNewCardsLink = ({ code, uiLocale, deck }: Props) => {
  const newCardCount = deck.progress.new;

  if (newCardCount === 0) {
    return null;
  }

  return (
    <Button
      variant="outline"
      // Above the link that makes the whole deck card clickable
      className="relative z-10 self-start"
      nativeButton={false}
      render={<Link href={inboxHref(code, { view: "new", deck: deck.slug })} />}
    >
      {getDictionary(uiLocale).decks.sortNew(newCardCount)}
    </Button>
  );
};

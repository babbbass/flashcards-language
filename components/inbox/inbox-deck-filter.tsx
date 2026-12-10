import { FilterLink } from "@/components/inbox/filter-link";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Inbox } from "@/lib/inbox/queries";
import { type InboxView, inboxHref } from "@/lib/inbox/views";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  uiLocale: UiLocale;
  view: InboxView;
  decks: Inbox["decks"];
  activeDeck: Inbox["activeDeck"];
};

/** Narrows the current list to one deck. Only shown when the list spans several decks. */
export const InboxDeckFilter = ({ code, uiLocale, view, decks, activeDeck }: Props) => {
  const filterStrings = getDictionary(uiLocale).inbox.decks;

  if (decks.length < 2) {
    return null;
  }

  return (
    <nav
      aria-label={filterStrings.label}
      className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
    >
      <ul className="flex gap-2">
        <li>
          <FilterLink href={inboxHref(code, { view })} active={!activeDeck}>
            {filterStrings.all}
          </FilterLink>
        </li>
        {decks.map((deck) => (
          <li key={deck.slug}>
            <FilterLink
              href={inboxHref(code, { view, deck: deck.slug })}
              active={deck.slug === activeDeck}
            >
              <span lang={deck.lang}>{deck.name}</span>
              <span className="tabular-nums opacity-80">{deck.count}</span>
            </FilterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

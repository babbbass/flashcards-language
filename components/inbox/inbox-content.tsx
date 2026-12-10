import { InboxDeckFilter } from "@/components/inbox/inbox-deck-filter";
import { InboxList } from "@/components/inbox/inbox-list";
import { InboxPagination } from "@/components/inbox/inbox-pagination";
import { InboxViews } from "@/components/inbox/inbox-views";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { getInbox } from "@/lib/inbox/queries";
import { INBOX_PARAMS, isInboxView, parsePage } from "@/lib/inbox/views";
import type { Language } from "@/lib/languages";

type Props = {
  language: Language;
  uiLocale: UiLocale;
  searchParams: PageProps<"/[uiLocale]/[lang]/inbox">["searchParams"];
};

/** Reads a single-valued query param: `?deck=a&deck=b` keeps the first one. */
const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

/** Data part of the Inbox: list switch, deck filter, then one page of cards to sort. */
export const InboxContent = async ({ language, uiLocale, searchParams }: Props) => {
  const params = await searchParams;
  const requestedView = firstValue(params[INBOX_PARAMS.view]);
  const view = isInboxView(requestedView) ? requestedView : "new";
  const deck = firstValue(params[INBOX_PARAMS.deck]);
  const page = parsePage(firstValue(params[INBOX_PARAMS.page]));

  const inbox = await getInbox(language.code, uiLocale, { view, deck, page });
  const inboxStrings = getDictionary(uiLocale).inbox;

  return (
    <>
      <div className="flex flex-col gap-4">
        <InboxViews code={language.code} uiLocale={uiLocale} view={view} counts={inbox.counts} />
        <p className="text-muted-foreground">{inboxStrings.intro[view]}</p>
        <InboxDeckFilter
          code={language.code}
          uiLocale={uiLocale}
          view={view}
          decks={inbox.decks}
          activeDeck={inbox.activeDeck}
        />
      </div>
      {inbox.cards.length === 0 ? (
        <p className="border-ink bg-card shadow-brutal rounded-2xl border-3 p-6 text-lg font-bold">
          {inboxStrings.empty[view]}
        </p>
      ) : (
        <>
          <InboxList
            // A new list (other view, deck or page) starts with nothing ticked
            key={`${view}/${inbox.activeDeck ?? ""}/${inbox.pagination.page}`}
            code={language.code}
            uiLocale={uiLocale}
            view={view}
            cards={inbox.cards}
            showDeck={!inbox.activeDeck && inbox.decks.length > 1}
            nativeLanguage={inbox.nativeLanguage}
            strings={inboxStrings.list}
          />
          <InboxPagination
            code={language.code}
            uiLocale={uiLocale}
            view={view}
            deck={inbox.activeDeck}
            pagination={inbox.pagination}
          />
        </>
      )}
    </>
  );
};

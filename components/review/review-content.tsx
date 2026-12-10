import { ReviewSession } from "@/components/review/review-session";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import { inboxHref } from "@/lib/inbox/views";
import type { Language } from "@/lib/languages";
import { getReviewSession } from "@/lib/review/queries";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/**
 * Data part of the Review tab. Always renders the same `ReviewSession`, even with an empty
 * queue: the page is refreshed at the end of a session, which must keep its state.
 */
export const ReviewContent = async ({ language, uiLocale }: Props) => {
  const { items, direction, nativeLanguage } = await getReviewSession(language.code);
  const reviewStrings = getDictionary(uiLocale).review;

  return (
    <ReviewSession
      code={language.code}
      locale={uiLocale}
      nativeLanguage={nativeLanguage}
      direction={direction}
      items={items}
      inboxHref={inboxHref(language.code, { view: "new" })}
      strings={{ ...reviewStrings.session, empty: reviewStrings.empty }}
    />
  );
};

import Link from "next/link";
import type { AddCardState } from "@/lib/cards/add-card-state";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  state: AddCardState;
  code: LanguageCode;
  inboxHref: string;
  strings: Dictionary["addCard"]["form"];
};

/**
 * Outcome of the last submission, in a live region that is always in the page, so screen
 * readers announce each new message. Field errors are shown on the fields themselves.
 */
export const AddCardStatus = ({ state, code, inboxHref, strings }: Props) => (
  // Never hidden: a live region removed from the accessibility tree announces nothing
  <div role="status">
    {state.status === "added" && (
      <p className="border-ink bg-card shadow-brutal-sm flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-xl border-2 p-4">
        <span>{strings.added}</span>
        <strong lang={code}>{state.term}</strong>
        <Link href={inboxHref} className="ml-auto font-bold underline underline-offset-4">
          {strings.inbox}
        </Link>
      </p>
    )}
    {state.status === "failed" && (
      <p className="border-destructive text-destructive rounded-xl border-2 p-4 font-bold">
        {strings.failed}
      </p>
    )}
  </div>
);

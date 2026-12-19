import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";

type Props = {
  uiLocale: UiLocale;
  /** Id of the heading, which names the section. */
  titleId: string;
  known: number;
  studied: number;
};

/** The big number, with the cards studied so far (or what to do when there are none). */
export const KnownCardsTotal = ({ uiLocale, titleId, known, studied }: Props) => {
  const knownStrings = getDictionary(uiLocale).home.known;

  return (
    <div className="flex flex-col gap-1">
      <h2 id={titleId} className="flex items-baseline gap-2">
        <span className="text-4xl tabular-nums">{known}</span>
        <span className="font-sans text-lg font-bold">{knownStrings.title(known)}</span>
      </h2>
      <p className="text-muted-foreground text-sm">
        {studied > 0 ? knownStrings.studied(studied) : knownStrings.empty}
      </p>
    </div>
  );
};

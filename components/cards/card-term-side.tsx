import { CardExample } from "@/components/cards/card-example";
import { CardTerm } from "@/components/cards/card-term";
import type { LanguageCode } from "@/lib/languages";
import type { SessionCard } from "@/lib/review/queries";

type Props = {
  card: Pick<SessionCard, "term" | "phonetic" | "example">;
  code: LanguageCode;
};

/** Everything in the studied language: the word and its example. */
export const CardTermSide = ({ card, code }: Props) => (
  <div className="flex w-full flex-col items-center gap-4">
    <CardTerm card={card} code={code} />
    <CardExample sentence={card.example} language={code} />
  </div>
);

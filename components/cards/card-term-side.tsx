import { CardExample } from "@/components/cards/card-example";
import { CardTerm } from "@/components/cards/card-term";
import SpeakableLine from "@/components/cards/speakable-line";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";
import type { SessionCard } from "@/lib/review/queries";

type Props = {
  card: Pick<SessionCard, "id" | "term" | "phonetic" | "example">;
  code: LanguageCode;
  listenLabels: Dictionary["review"]["session"]["listen"];
};

/** Everything in the studied language: the word and its example, both can be listened to. */
export const CardTermSide = ({ card, code, listenLabels }: Props) => (
  <div className="flex w-full flex-col items-center gap-4">
    <SpeakableLine
      cardId={card.id}
      part="term"
      text={card.term}
      code={code}
      label={listenLabels.term}
    >
      <CardTerm card={card} code={code} />
    </SpeakableLine>
    {card.example && (
      <SpeakableLine
        cardId={card.id}
        part="example"
        text={card.example}
        code={code}
        label={listenLabels.example}
      >
        <CardExample sentence={card.example} language={code} />
      </SpeakableLine>
    )}
  </div>
);

import { CardExample } from "@/components/cards/card-example";
import { CardTerm } from "@/components/cards/card-term";
import SpeakButton from "@/components/cards/speak-button";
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
    <div className="flex max-w-full items-center justify-center gap-3">
      <CardTerm card={card} code={code} />
      <SpeakButton
        cardId={card.id}
        part="term"
        text={card.term}
        code={code}
        label={listenLabels.term}
      />
    </div>
    {card.example && (
      <div className="flex max-w-full items-center justify-center gap-3">
        <CardExample sentence={card.example} language={code} />
        <SpeakButton
          cardId={card.id}
          part="example"
          text={card.example}
          code={code}
          label={listenLabels.example}
        />
      </div>
    )}
  </div>
);

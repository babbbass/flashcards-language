import { CardExample } from "@/components/cards/card-example";
import { CardTranslation } from "@/components/cards/card-translation";
import type { SessionCard } from "@/lib/review/queries";

type Props = {
  card: Pick<SessionCard, "translation" | "exampleTranslation">;
  nativeLanguage: string;
};

/** Everything in the user's own language: the meaning and the translated example. */
export const CardTranslationSide = ({ card, nativeLanguage }: Props) => (
  <div className="flex w-full flex-col items-center gap-4">
    <CardTranslation translation={card.translation} nativeLanguage={nativeLanguage} />
    <CardExample sentence={card.exampleTranslation} language={nativeLanguage} />
  </div>
);

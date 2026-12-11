"use client";

import { useEffect, useRef, useState } from "react";
import { ActionBar } from "@/components/action-bar";
import { CardNote } from "@/components/cards/card-note";
import { CardTermSide } from "@/components/cards/card-term-side";
import { CardTranslationSide } from "@/components/cards/card-translation-side";
import { FlashCard } from "@/components/cards/flash-card";
import { Kbd } from "@/components/kbd";
import { RatingButtons } from "@/components/review/rating-buttons";
import { Button } from "@/components/ui/button";
import type { Direction } from "@/generated/prisma/enums";
import { useHotkeys } from "@/hooks/use-hotkeys";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";
import type { SessionCard } from "@/lib/review/queries";
import { GRADES, type Grade } from "@/lib/review/scheduler";

type Props = {
  card: SessionCard;
  direction: Direction;
  code: LanguageCode;
  nativeLanguage: string;
  locale: string;
  /** Instant the intervals were computed at. */
  now: Date;
  intervals: { grade: Grade; due: Date }[];
  strings: Dictionary["review"]["session"];
  onAnswer: (grade: Grade) => void;
};

/**
 * Recall first, then check: one side (by the user's review direction), "Show answer"
 * (Space), then the other side and the four answers (keys 1 to 4).
 */
export const ReviewCard = ({
  card,
  direction,
  code,
  nativeLanguage,
  locale,
  now,
  intervals,
  strings,
  onAnswer,
}: Props) => {
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLButtonElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  // Keyboard on "Show answer" for a new card, then on the answer so screen readers read it
  useEffect(() => {
    if (!revealed) {
      revealRef.current?.focus();
      return;
    }
    answerRef.current?.focus({ preventScroll: true });
    // The browser counts what the sticky bar covers as visible: the answer's scroll margin
    // (height of the bars) brings it above them. Optional call: jsdom has no scrollIntoView
    answerRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [revealed]);

  useHotkeys(
    revealed
      ? Object.fromEntries(GRADES.map((grade, index) => [String(index + 1), () => onAnswer(grade)]))
      : { " ": () => setRevealed(true) },
  );

  const termSide = <CardTermSide card={card} code={code} listenLabels={strings.listen} />;
  const translationSide = <CardTranslationSide card={card} nativeLanguage={nativeLanguage} />;
  const [prompt, response] =
    direction === "FORWARD" ? [termSide, translationSide] : [translationSide, termSide];

  return (
    <>
      <FlashCard>
        {prompt}
        {revealed && (
          <div
            ref={answerRef}
            tabIndex={-1}
            className="flex w-full scroll-mb-56 flex-col items-center gap-4 outline-none sm:scroll-mb-64 sm:gap-5 md:scroll-mb-44"
          >
            <hr className="border-ink w-full border-t-2 border-dashed" />
            {response}
            <CardNote note={card.note} label={strings.note} />
          </div>
        )}
      </FlashCard>
      <ActionBar>
        {revealed ? (
          <RatingButtons
            now={now}
            intervals={intervals}
            labels={strings.grades}
            question={strings.rate}
            locale={locale}
            onAnswer={onAnswer}
          />
        ) : (
          <Button
            ref={revealRef}
            size="lg"
            className="h-12 flex-1 text-base"
            aria-keyshortcuts="Space"
            onClick={() => setRevealed(true)}
          >
            {strings.reveal}
            <Kbd>{strings.spaceKey}</Kbd>
          </Button>
        )}
      </ActionBar>
    </>
  );
};

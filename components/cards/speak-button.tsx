"use client";

import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import useSpeech from "@/hooks/use-speech";
import type { LanguageCode } from "@/lib/languages";
import { type SpeechPart, speechHref } from "@/lib/speech/routes";
import { cn } from "@/lib/utils";

type Props = {
  cardId: string;
  part: SpeechPart;
  /** That part's text, read by the browser when there is no generated audio. */
  text: string;
  code: LanguageCode;
  label: string;
  /** Id of the element showing the text, to tell apart the buttons of a list. */
  describedBy?: string;
  className?: string;
};

/** Plays a card's word or example sentence. */
const SpeakButton = ({ cardId, part, text, code, label, describedBy, className }: Props) => {
  const { speak } = useSpeech(code);

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className={cn("rounded-full", className)}
      aria-label={label}
      aria-describedby={describedBy}
      // A click leaves the focus where it was, so Space still shows the answer
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => speak(text, speechHref(cardId, part))}
    >
      <Volume2 aria-hidden="true" />
    </Button>
  );
};

export default SpeakButton;

import type { ComponentProps, ReactNode } from "react";
import SpeakButton from "@/components/cards/speak-button";

type Props = ComponentProps<typeof SpeakButton> & {
  /** The text on screen, next to the button that reads it. */
  children: ReactNode;
};

/** A word or a sentence with its listen button. */
const SpeakableLine = ({ children, ...speakButton }: Props) => (
  <div className="flex max-w-full items-center justify-center gap-3">
    {children}
    <SpeakButton {...speakButton} />
  </div>
);

export default SpeakableLine;

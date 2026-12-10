type Props = {
  sentence: string | null;
  /** Language of the sentence (WCAG 3.1.2). */
  language: string;
};

/** Example sentence under a word, in grey to stand apart from it. */
export const CardExample = ({ sentence, language }: Props) =>
  sentence ? (
    <p lang={language} className="text-muted-foreground text-lg break-words">
      {sentence}
    </p>
  ) : null;

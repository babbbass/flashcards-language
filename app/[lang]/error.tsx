"use client";

import type { ErrorInfo } from "next/error";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLanguageCode } from "@/lib/languages";

type Props = Pick<ErrorInfo, "retry">;

/**
 * A page of a language failed (typically the database being unreachable): the tab bar stays,
 * and the user can try again without reloading the app.
 */
const LanguageError = ({ retry }: Props) => {
  const { lang } = useParams<{ lang: string }>();
  const errorStrings = getDictionary(isLanguageCode(lang) ? lang : "en").error;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 p-4 sm:p-6">
      <h1 className="text-3xl">{errorStrings.title}</h1>
      <p className="text-muted-foreground">{errorStrings.text}</p>
      <Button size="lg" onClick={() => retry()}>
        {errorStrings.retry}
      </Button>
    </main>
  );
};

export default LanguageError;

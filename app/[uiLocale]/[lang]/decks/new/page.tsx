import { Suspense } from "react";
import { AddCardContent } from "@/components/add-card/add-card-content";
import { AddCardSkeleton } from "@/components/add-card/add-card-skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { resolveUiLocale } from "@/lib/i18n/ui-locales";
import { languageFromParam } from "@/lib/language-route";

type Props = PageProps<"/[uiLocale]/[lang]/decks/new">;

/**
 * "Add card": a private card for the user's personal deck. The language is checked BEFORE
 * the Suspense boundary (real 404 status); the form needs the user (native language for the
 * translation fields), so it streams in.
 */
const AddCardPage = async ({ params }: Props) => {
  const { lang, uiLocale } = await params;
  const language = languageFromParam(lang);
  const interfaceLocale = resolveUiLocale(uiLocale, language.code);
  const addCardStrings = getDictionary(interfaceLocale).addCard;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl">{addCardStrings.title}</h1>
        <p className="text-muted-foreground">{addCardStrings.intro}</p>
      </div>
      <Suspense fallback={<AddCardSkeleton />}>
        <AddCardContent language={language} uiLocale={interfaceLocale} />
      </Suspense>
    </main>
  );
};

export default AddCardPage;

import { Suspense } from "react";
import { ProfileContent } from "@/components/profile/profile-content";
import { ProfileSkeleton } from "@/components/profile/profile-skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { resolveUiLocale } from "@/lib/i18n/ui-locales";
import { languageFromParam } from "@/lib/language-route";

type Props = PageProps<"/[uiLocale]/[lang]/profile">;

/**
 * Profile: the review settings (card direction, time zone) and the account. The language is
 * checked BEFORE the Suspense boundary (real 404 status); the user's settings stream in.
 */
const ProfilePage = async ({ params }: Props) => {
  const { lang, uiLocale } = await params;
  const language = languageFromParam(lang);
  const interfaceLocale = resolveUiLocale(uiLocale, language.code);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6">
      <h1 className="text-4xl">{getDictionary(interfaceLocale).profile.title}</h1>
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent language={language} uiLocale={interfaceLocale} />
      </Suspense>
    </main>
  );
};

export default ProfilePage;

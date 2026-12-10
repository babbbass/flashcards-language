import { AccountSettings } from "@/components/profile/account-settings";
import InstallSection from "@/components/profile/install-section";
import { ProfileSection } from "@/components/profile/profile-section";
import { ReviewSettingsForm } from "@/components/profile/review-settings-form";
import { requireUser } from "@/lib/auth/current-user";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { resolveUiLocale, type UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";
import { directionOptions } from "@/lib/profile/direction-options";
import { timeZoneOptions } from "@/lib/profile/time-zones";
import { uiLanguageOptions } from "@/lib/profile/ui-language-options";

type Props = {
  language: Language;
  uiLocale: UiLocale;
};

/**
 * Data part of the Profile tab. The settings form gets ready-made strings and options;
 * the time zones come from the server so the list is the one the action validates against.
 */
export const ProfileContent = async ({ language, uiLocale }: Props) => {
  const user = await requireUser();
  const dictionary = getDictionary(uiLocale);
  const profileStrings = dictionary.profile;

  return (
    <>
      <ProfileSection id="settings" title={profileStrings.settings}>
        <ReviewSettingsForm
          uiLanguages={uiLanguageOptions()}
          // Not recorded yet on the very first visit: the page's language is about to be
          savedUiLanguage={resolveUiLocale(user.uiLanguage ?? uiLocale, uiLocale)}
          directions={directionOptions(language.code, user.nativeLanguage, uiLocale)}
          savedDirection={user.reviewDirection}
          savedTimeZone={user.timezone}
          timeZones={timeZoneOptions(user.timezone)}
          strings={profileStrings.form}
        />
      </ProfileSection>
      <InstallSection strings={dictionary.install} />
      <ProfileSection id="account" title={profileStrings.account.title}>
        <AccountSettings signOutLabel={profileStrings.account.signOut} />
      </ProfileSection>
    </>
  );
};

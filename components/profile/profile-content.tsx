import { AccountSettings } from "@/components/profile/account-settings";
import { ProfileSection } from "@/components/profile/profile-section";
import { ReviewSettingsForm } from "@/components/profile/review-settings-form";
import { requireUser } from "@/lib/auth/current-user";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";
import type { Language } from "@/lib/languages";
import { directionOptions } from "@/lib/profile/direction-options";
import { timeZoneOptions } from "@/lib/profile/time-zones";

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
  const profileStrings = getDictionary(uiLocale).profile;

  return (
    <>
      <ProfileSection id="review-settings" title={profileStrings.settings}>
        <ReviewSettingsForm
          directions={directionOptions(language.code, user.nativeLanguage, uiLocale)}
          savedDirection={user.reviewDirection}
          savedTimeZone={user.timezone}
          timeZones={timeZoneOptions(user.timezone)}
          strings={profileStrings.form}
        />
      </ProfileSection>
      <ProfileSection id="account" title={profileStrings.account.title}>
        <AccountSettings signOutLabel={profileStrings.account.signOut} />
      </ProfileSection>
    </>
  );
};

import { AccountSettings } from "@/components/profile/account-settings";
import { ProfileSection } from "@/components/profile/profile-section";
import { ReviewSettingsForm } from "@/components/profile/review-settings-form";
import { requireUser } from "@/lib/auth/current-user";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Language } from "@/lib/languages";
import { directionOptions } from "@/lib/profile/direction-options";
import { timeZoneOptions } from "@/lib/profile/time-zones";

type Props = {
  language: Language;
};

/**
 * Data part of the Profile tab. The settings form gets ready-made strings and options
 * (dictionaries never ship to the browser); the time zones come from the server so the
 * list is the one the action validates against.
 */
export const ProfileContent = async ({ language }: Props) => {
  const user = await requireUser();
  const profileStrings = getDictionary(language.code).profile;

  return (
    <>
      <ProfileSection id="review-settings" title={profileStrings.settings}>
        <ReviewSettingsForm
          directions={directionOptions(language, user.nativeLanguage)}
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

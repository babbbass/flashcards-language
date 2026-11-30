import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { ReviewSettingsState } from "@/lib/profile/settings-state";

type Props = {
  status: ReviewSettingsState["status"];
  strings: Dictionary["profile"]["form"];
};

/**
 * Outcome of the last save, in a live region that is always in the page, so screen readers
 * announce each new message.
 */
export const SettingsStatus = ({ status, strings }: Props) => (
  // Never hidden: a live region removed from the accessibility tree announces nothing
  <div role="status">
    {status === "saved" && (
      <p className="border-ink bg-card shadow-brutal-sm rounded-xl border-2 p-4 font-bold">
        {strings.saved}
      </p>
    )}
    {(status === "invalid" || status === "failed") && (
      <p className="border-destructive text-destructive rounded-xl border-2 p-4 font-bold">
        {strings[status]}
      </p>
    )}
  </div>
);

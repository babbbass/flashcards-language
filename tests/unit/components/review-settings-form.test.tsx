import { act, fireEvent, render, screen } from "@testing-library/react";
import { ReviewSettingsForm } from "@/components/profile/review-settings-form";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { saveReviewSettings } from "@/lib/profile/actions";

jest.mock("@/lib/profile/actions", () => ({ saveReviewSettings: jest.fn() }));

const strings = getDictionary("en").profile.form;

const renderForm = () =>
  render(
    <ReviewSettingsForm
      uiLanguages={[
        { value: "en", label: "English" },
        { value: "fr", label: "Français" },
      ]}
      savedUiLanguage="en"
      directions={[{ value: "FORWARD", title: "English → French", description: "" }]}
      savedDirection="FORWARD"
      savedTimeZone="Europe/Paris"
      timeZones={["Africa/Abidjan", "Europe/Paris"]}
      strings={strings}
    />,
  );

const select = (label: string) => screen.getByRole("combobox", { name: label });

describe("ReviewSettingsForm", () => {
  it.each(["saved", "failed"] as const)(
    "keeps what was picked on screen once the save has %s",
    async (status) => {
      jest.mocked(saveReviewSettings).mockResolvedValue({ status });
      renderForm();
      fireEvent.change(select(strings.uiLanguage.label), { target: { value: "fr" } });

      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: strings.submit }));
      });

      expect(select(strings.uiLanguage.label)).toHaveValue("fr");
      expect(select(strings.timeZone.label)).toHaveValue("Europe/Paris");
      const [, formData] = jest.mocked(saveReviewSettings).mock.calls[0] ?? [];
      expect(formData?.get("uiLanguage")).toBe("fr");
      expect(formData?.get("timezone")).toBe("Europe/Paris");
    },
  );
});

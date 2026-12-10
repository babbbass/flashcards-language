import { render } from "@testing-library/react";
import { UiLocaleSync } from "@/components/ui-locale-sync";

describe("UiLocaleSync", () => {
  it("copies the user's interface language into the cookie the proxy reads", () => {
    render(<UiLocaleSync chosenLocale="fr" renderedLocale="fr" />);

    expect(document.cookie).toContain("ui-locale=fr");
  });
});

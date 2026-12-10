import { render, screen } from "@testing-library/react";
import { LanguageShell } from "@/components/language-shell";
import { LANGUAGES } from "@/lib/languages";

let mockSegments: string[] = [];
jest.mock("next/navigation", () => ({ useSelectedLayoutSegments: () => mockSegments }));
// Reads the browser, tested on its own
jest.mock("@/components/pwa/install-popup", () => ({ __esModule: true, default: () => null }));
// Header = Clerk's user button, irrelevant here
jest.mock("@/components/language-header", () => ({ LanguageHeader: () => null }));
// Both read the database: here they never answer
const mockNeverResolves = new Promise<never>(() => {});
jest.mock("@/components/navigation/stats-tab-badge", () => ({
  StatsTabBadge: () => {
    throw mockNeverResolves;
  },
}));
jest.mock("@/components/remember-language", () => ({
  RememberLanguage: () => {
    throw mockNeverResolves;
  },
}));

const [english] = LANGUAGES;

describe("LanguageShell", () => {
  it("shows the navigation and the page while the database has not answered", () => {
    render(
      <LanguageShell language={english} uiLocale="en">
        <p>page content</p>
      </LanguageShell>,
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Review" })).toHaveAttribute("href", "/en/review");
    expect(screen.getByText("page content")).toBeInTheDocument();
  });

  it("speaks the interface language, keeping the links of the language studied", () => {
    render(
      <LanguageShell language={english} uiLocale="fr">
        <p>page content</p>
      </LanguageShell>,
    );

    expect(screen.getByRole("link", { name: "Réviser" })).toHaveAttribute("href", "/en/review");
  });

  it.each([
    [[], "Home", "page"],
    [["decks"], "Decks", "page"],
    [["decks", "new"], "Decks", "true"],
  ])("on the segments %j marks the %s tab as current (%s)", (segments, tab, current) => {
    mockSegments = segments;

    render(
      <LanguageShell language={english} uiLocale="en">
        <p>page content</p>
      </LanguageShell>,
    );

    expect(screen.getByRole("link", { name: tab })).toHaveAttribute("aria-current", current);
  });
});

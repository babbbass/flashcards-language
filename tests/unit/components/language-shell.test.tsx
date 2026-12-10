import { render, screen } from "@testing-library/react";
import { LanguageShell } from "@/components/language-shell";
import { LANGUAGES } from "@/lib/languages";

jest.mock("next/navigation", () => ({ usePathname: () => "/en" }));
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
      <LanguageShell language={english}>
        <p>page content</p>
      </LanguageShell>,
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Review" })).toHaveAttribute("href", "/en/review");
    expect(screen.getByText("page content")).toBeInTheDocument();
  });
});

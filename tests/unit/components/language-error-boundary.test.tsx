import { render, screen } from "@testing-library/react";
import { LanguageErrorBoundary } from "@/components/language-error-boundary";
import { getDictionary } from "@/lib/i18n/get-dictionary";

jest.mock("next/navigation", () => ({ useParams: () => ({ uiLocale: "es" }) }));

const Broken = (): never => {
  throw new Error("database unreachable");
};

describe("LanguageErrorBoundary", () => {
  it("shows the error screen of the language when its content fails", () => {
    // React logs caught errors: expected here
    jest.spyOn(console, "error").mockImplementation(() => {});

    render(
      <LanguageErrorBoundary>
        <Broken />
      </LanguageErrorBoundary>,
    );

    expect(screen.getByRole("heading")).toHaveTextContent(getDictionary("es").error.title);
    jest.restoreAllMocks();
  });
});

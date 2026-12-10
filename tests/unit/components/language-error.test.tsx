import { fireEvent, render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import LanguageError from "@/app/[uiLocale]/[lang]/error";
import { getDictionary } from "@/lib/i18n/get-dictionary";

jest.mock("next/navigation", () => ({ useParams: jest.fn() }));

describe("LanguageError", () => {
  it.each([
    ["en", "en"],
    ["es", "es"],
    ["fr", "fr"],
    ["xx", "en"],
  ] as const)("with the %s interface speaks %s", (uiLocale, spoken) => {
    jest.mocked(useParams).mockReturnValue({ uiLocale });

    render(<LanguageError retry={() => {}} />);

    expect(screen.getByRole("heading")).toHaveTextContent(getDictionary(spoken).error.title);
  });

  it("retries on demand", () => {
    jest.mocked(useParams).mockReturnValue({ uiLocale: "en" });
    const retry = jest.fn();
    render(<LanguageError retry={retry} />);

    fireEvent.click(screen.getByRole("button", { name: getDictionary("en").error.retry }));

    expect(retry).toHaveBeenCalledTimes(1);
  });
});

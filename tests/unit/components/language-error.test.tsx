import { fireEvent, render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import LanguageError from "@/app/[lang]/error";
import { getDictionary } from "@/lib/i18n/get-dictionary";

jest.mock("next/navigation", () => ({ useParams: jest.fn() }));

describe("LanguageError", () => {
  it.each([
    ["en", "en"],
    ["es", "es"],
    ["xx", "en"],
  ] as const)("on /%s speaks %s", (lang, spoken) => {
    jest.mocked(useParams).mockReturnValue({ lang });

    render(<LanguageError retry={() => {}} />);

    expect(screen.getByRole("heading")).toHaveTextContent(getDictionary(spoken).error.title);
  });

  it("retries on demand", () => {
    jest.mocked(useParams).mockReturnValue({ lang: "en" });
    const retry = jest.fn();
    render(<LanguageError retry={retry} />);

    fireEvent.click(screen.getByRole("button", { name: getDictionary("en").error.retry }));

    expect(retry).toHaveBeenCalledTimes(1);
  });
});

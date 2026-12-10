import { render, screen } from "@testing-library/react";
import { AddCardContent } from "@/components/add-card/add-card-content";
import { LANGUAGES } from "@/lib/languages";

jest.mock("@/lib/auth/current-user", () => ({
  requireUser: jest.fn(async () => ({ nativeLanguage: "fr" })),
}));
jest.mock("@/lib/cards/actions", () => ({ addCard: jest.fn() }));

const [english, spanish] = LANGUAGES;

describe("AddCardContent", () => {
  it("asks for everything in the studied language first, then the translations", async () => {
    render(await AddCardContent({ language: english }));

    const fieldNames = screen.getAllByRole("textbox").map((field) => field.getAttribute("name"));
    expect(fieldNames).toEqual([
      "term",
      "example",
      "phonetic",
      "translation",
      "exampleTranslation",
      "note",
    ]);
  });

  it.each([
    [english, /^Translation \(French\)/, /^Translation of the example \(French\)/],
    [spanish, /^Traducción \(francés\)/, /^Traducción del ejemplo \(francés\)/],
  ])(
    "names the user's language on the translation fields",
    async (language, translation, example) => {
      render(await AddCardContent({ language }));

      expect(screen.getByRole("textbox", { name: translation })).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: example })).toBeInTheDocument();
    },
  );
});

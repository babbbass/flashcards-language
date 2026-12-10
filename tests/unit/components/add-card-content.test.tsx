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
    render(await AddCardContent({ language: english, uiLocale: "en" }));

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
    ["en", "French", /^Translation\s*French/, /^Translation of the example\s*French/],
    ["es", "francés", /^Traducción\s*francés/, /^Traducción del ejemplo\s*francés/],
    ["fr", "français", /^Traduction\s*français/, /^Traduction de l’exemple\s*français/],
  ] as const)(
    "with the %s interface, flags the translation fields with the user's language",
    async (uiLocale, flagName, translation, example) => {
      render(await AddCardContent({ language: spanish, uiLocale }));

      expect(screen.getAllByRole("img", { name: flagName })).toHaveLength(2);
      expect(screen.getByRole("textbox", { name: translation })).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: example })).toBeInTheDocument();
    },
  );
});

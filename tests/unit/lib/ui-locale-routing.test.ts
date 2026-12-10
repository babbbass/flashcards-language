import { uiLocaleRewritePath } from "@/lib/i18n/ui-locale-routing";

describe("uiLocaleRewritePath", () => {
  it.each([
    ["/es", undefined, "/es/es"],
    ["/en/decks/new", undefined, "/en/en/decks/new"],
    ["/es/review", "fr", "/fr/es/review"],
    ["/en", "es", "/es/en"],
    ["/es", "xx", "/es/es"],
  ])("serves %s with the choice %s from %s", (pathname, chosenLocale, expected) => {
    expect(uiLocaleRewritePath(pathname, chosenLocale)).toBe(expected);
  });

  it.each(["/", "/languages", "/sign-in", "/fr", "/english"])("leaves %s alone", (pathname) => {
    expect(uiLocaleRewritePath(pathname, "fr")).toBeNull();
  });
});

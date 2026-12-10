import { directionOptions } from "@/lib/profile/direction-options";

describe("directionOptions", () => {
  it.each([
    ["en", "Spanish → French"],
    ["es", "Español → Francés"],
    ["fr", "Espagnol → Français"],
  ] as const)("with the %s interface, names the languages in it", (uiLocale, title) => {
    const [forward] = directionOptions("es", "fr", uiLocale);

    expect(forward?.title).toBe(title);
  });
});

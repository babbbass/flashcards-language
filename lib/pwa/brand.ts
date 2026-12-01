/**
 * Brand values for what cannot read the CSS variables of `app/globals.css`: the web app
 * manifest, the `<meta name="theme-color">` and the generated app icons.
 * Keep in sync with `--ink`, `--paper` and the flag colors there.
 */
export const APP_NAME = "Flashcards";

export const APP_DESCRIPTION = "Learn languages with spaced-repetition flashcards";

export const BRAND_COLORS = {
  ink: "#0a0a0a",
  paper: "#fff8e7",
  card: "#ffffff",
  ukBlue: "#012169",
  esRed: "#aa151b",
  esYellow: "#f1bf00",
} as const;

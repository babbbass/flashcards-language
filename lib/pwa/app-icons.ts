/**
 * Sizes of the generated app icons (`app/icon.tsx`), served at `/icon/<id>`.
 * The favicon fills its few pixels; the install icons keep the cards inside the safe zone,
 * so the same image serves as a regular and a maskable icon.
 */
export const APP_ICONS = [
  { id: "32", size: 32, contentScale: 0.94 },
  { id: "192", size: 192, contentScale: 0.6 },
  { id: "512", size: 512, contentScale: 0.6 },
] as const;

export type AppIconId = (typeof APP_ICONS)[number]["id"];

export const appIconHref = (id: AppIconId) => `/icon/${id}`;

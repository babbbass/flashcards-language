/**
 * Sizes of the generated install icons (`app/icon.tsx`), served at `/icon/<id>`. The cards
 * stay inside the safe zone, so the same image serves as a regular and a maskable icon.
 * The browser tab uses `app/favicon.ico` (the UK flag) instead.
 */
export const APP_ICONS = [
  { id: "192", sideInPixels: 192, safeZoneScale: 0.6 },
  { id: "512", sideInPixels: 512, safeZoneScale: 0.6 },
] as const;

export type AppIconId = (typeof APP_ICONS)[number]["id"];

export const appIconHref = (id: AppIconId) => `/icon/${id}`;

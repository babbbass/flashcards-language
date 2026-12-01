import type { MetadataRoute } from "next";
import { APP_ICONS, appIconHref } from "@/lib/pwa/app-icons";
import { APP_DESCRIPTION, APP_NAME, BRAND_COLORS } from "@/lib/pwa/brand";

/** Install icons: the favicon size is too small for a home screen. */
const INSTALL_ICONS = APP_ICONS.filter(({ size }) => size >= 192);

/**
 * Web app manifest (`/manifest.webmanifest`): makes the app installable, opening on `/`,
 * which reopens the last language studied. Each icon is listed for both purposes: its
 * cards sit inside the safe zone, so Android may mask it.
 */
const manifest = (): MetadataRoute.Manifest => ({
  id: "/",
  name: APP_NAME,
  short_name: APP_NAME,
  description: APP_DESCRIPTION,
  lang: "en",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: BRAND_COLORS.paper,
  theme_color: BRAND_COLORS.paper,
  icons: INSTALL_ICONS.flatMap(({ id, size }) =>
    (["any", "maskable"] as const).map((purpose) => ({
      src: appIconHref(id),
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose,
    })),
  ),
});

export default manifest;

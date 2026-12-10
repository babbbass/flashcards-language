"use client";

import { useEffect } from "react";
import { uiLocaleCookie } from "@/lib/i18n/ui-locale-cookie";
import type { UiLocale } from "@/lib/i18n/ui-locales";

type Props = {
  /** The user's interface language, as stored in the database. */
  chosenLocale: UiLocale;
  /** The one this page was rendered in. */
  renderedLocale: UiLocale;
};

/**
 * Renders nothing: copies the user's interface language into the cookie `proxy.ts` reads, and
 * reloads when the page speaks another one (just changed in the profile, or a new device).
 * A full load, since the locale is a parameter of the root layout.
 */
export const UiLocaleSync = ({ chosenLocale, renderedLocale }: Props) => {
  useEffect(() => {
    const cookie = uiLocaleCookie(chosenLocale);
    // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not in every browser
    document.cookie = cookie.header;
    // Reloading without the cookie (blocked by the browser) would loop forever
    if (chosenLocale !== renderedLocale && document.cookie.includes(cookie.pair)) {
      window.location.reload();
    }
  }, [chosenLocale, renderedLocale]);

  return null;
};

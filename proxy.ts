import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { SIGN_IN_URL, SIGN_UP_URL } from "@/lib/auth/routes";
import {
  publicLanguagePath,
  UI_LOCALE_COOKIE,
  uiLocaleRewritePath,
} from "@/lib/i18n/ui-locale-routing";

/**
 * Next.js 16 Proxy (formerly Middleware): attaches the Clerk session to requests, and
 * rewrites language URLs to their interface language (the browser keeps the public URL).
 * A rewrite rather than a cookie read at render time keeps those pages prerendered.
 *
 * Access control is NOT done here (path matching can drift from real routes). Every
 * server code path that reads user data calls `requireUser()` (lib/auth/current-user.ts),
 * which redirects to sign-in when there is no session. This is what both Clerk Core 3
 * and the Next.js 16 docs recommend.
 *
 * The sign-in/up URLs set here are the ones server-side `auth.protect()` redirects to.
 */
export default clerkMiddleware(
  (_auth, request) => {
    const url = request.nextUrl.clone();
    const publicPath = publicLanguagePath(url.pathname);
    if (publicPath) {
      url.pathname = publicPath;
      return NextResponse.redirect(url);
    }
    const pathname = uiLocaleRewritePath(
      request.nextUrl.pathname,
      request.cookies.get(UI_LOCALE_COOKIE)?.value,
    );
    if (!pathname) {
      return;
    }
    url.pathname = pathname;
    return NextResponse.rewrite(url);
  },
  { signInUrl: SIGN_IN_URL, signUpUrl: SIGN_UP_URL },
);

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};

import { Protected } from "@/components/auth/protected";
import { LanguageErrorBoundary } from "@/components/language-error-boundary";
import { LanguageShell } from "@/components/language-shell";
import { RootDocument, siteMetadata, siteViewport } from "@/components/root-document";
import { isUiLocale } from "@/lib/i18n/ui-locales";
import { findLanguage, languageStaticParams } from "@/lib/language-route";

export const generateStaticParams = languageStaticParams;

export const metadata = siteMetadata;

export const viewport = siteViewport;

type Props = LayoutProps<"/[uiLocale]/[lang]">;

/**
 * Root layout of everything under `/en`, `/es`…: the page itself is declared in the
 * interface language (`<html lang>`, WCAG 3.1.1), and every page is signed-in only. The frame
 * around the pages holds no user data, so it sits outside `<Protected>` and is prerendered.
 * `uiLocale` never shows in the browser's URL: `proxy.ts` adds it.
 *
 * An unknown code (`/xx`) must not throw here: `notFound()` from a root layout falls back to
 * Next's bare default 404. The layout renders a plain English document instead and the page's
 * `languageFromParam` throws, which `app/[uiLocale]/[lang]/not-found.tsx` renders with the app's 404.
 */
const LanguageRootLayout = async ({ children, params }: Props) => {
  const { lang, uiLocale } = await params;
  const language = findLanguage(lang);

  if (!language) {
    return <RootDocument lang="en">{children}</RootDocument>;
  }

  const interfaceLocale = isUiLocale(uiLocale) ? uiLocale : language.code;

  return (
    <RootDocument lang={interfaceLocale}>
      <LanguageShell language={language} uiLocale={interfaceLocale}>
        <LanguageErrorBoundary>
          <Protected>{children}</Protected>
        </LanguageErrorBoundary>
      </LanguageShell>
    </RootDocument>
  );
};

export default LanguageRootLayout;

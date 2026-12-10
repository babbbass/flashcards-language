"use client";

import { catchError, type ErrorInfo } from "next/error";
import { LanguageErrorScreen } from "@/components/language-error-screen";

type Props = object;

/**
 * For what the layout of `[lang]` renders itself (the auth gate reads the database):
 * `error.tsx` only covers the pages below it.
 */
export const LanguageErrorBoundary = catchError((_props: Props, { retry }: ErrorInfo) => (
  <LanguageErrorScreen retry={retry} />
));

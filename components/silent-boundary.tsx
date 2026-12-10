"use client";

import { catchError } from "next/error";

/** Error boundary that renders nothing. `redirect()` and `notFound()` still go through. */
export const SilentBoundary = catchError(() => null);

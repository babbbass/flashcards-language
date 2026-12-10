import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { UiLocale } from "@/lib/i18n/ui-locales";

type Props = {
  uiLocale: UiLocale;
  page: number;
  pageCount: number;
  /** URL of a page of the list. */
  hrefOf: (page: number) => string;
};

/**
 * Previous / next page of a list. Hidden when everything fits on one page; at either end the
 * button is disabled rather than a link to nowhere (no dead links).
 */
const Pagination = ({ uiLocale, page, pageCount, hrefOf }: Props) => {
  const paginationStrings = getDictionary(uiLocale).pagination;

  if (pageCount <= 1) {
    return null;
  }

  const step = (target: number, children: ReactNode) =>
    target >= 1 && target <= pageCount ? (
      <Button
        variant="outline"
        size="lg"
        nativeButton={false}
        render={<Link href={hrefOf(target)} />}
      >
        {children}
      </Button>
    ) : (
      <Button variant="outline" size="lg" disabled>
        {children}
      </Button>
    );

  return (
    <nav aria-label={paginationStrings.label} className="flex items-center justify-between gap-3">
      {step(
        page - 1,
        <>
          <ChevronLeft aria-hidden="true" />
          {paginationStrings.previous}
        </>,
      )}
      <p className="text-sm font-bold tabular-nums">{paginationStrings.page(page, pageCount)}</p>
      {step(
        page + 1,
        <>
          {paginationStrings.next}
          <ChevronRight aria-hidden="true" />
        </>,
      )}
    </nav>
  );
};

export default Pagination;

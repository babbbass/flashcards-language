import { Plus } from "lucide-react";
import Link from "next/link";
import HoverHint from "@/components/hover-hint";
import { buttonVariants } from "@/components/ui/button";
import { addCardHref } from "@/lib/cards/routes";
import type { LanguageCode } from "@/lib/languages";
import { cn } from "@/lib/utils";

type Props = {
  code: LanguageCode;
  /** Accessible name and tooltip, the icon being all there is to see. */
  label: string;
};

/**
 * Round "+" of the header, the size of the account avatar next to it: a new card from any
 * screen of the language. A link dressed as a button, so it is announced as a link.
 */
const QuickAddLink = ({ code, label }: Props) => (
  <HoverHint text={label}>
    <Link
      href={addCardHref(code)}
      aria-label={label}
      // No offset shadow: it would make the button look bigger than the avatar
      className={cn(
        buttonVariants({ variant: "accent", size: "icon-sm" }),
        "rounded-full shadow-none",
      )}
    >
      <Plus aria-hidden="true" className="size-4" />
    </Link>
  </HoverHint>
);

export default QuickAddLink;

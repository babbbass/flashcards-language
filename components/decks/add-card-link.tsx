import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { addCardHref } from "@/lib/cards/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
};

/** Opens the "Add card" form: the card goes into the user's personal deck. */
export const AddCardLink = ({ code }: Props) => (
  <Button variant="accent" nativeButton={false} render={<Link href={addCardHref(code)} />}>
    <Plus aria-hidden="true" data-icon="inline-start" />
    {getDictionary(code).addCard.open}
  </Button>
);

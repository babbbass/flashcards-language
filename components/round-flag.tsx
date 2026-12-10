import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  flag: StaticImageData;
  /** Empty when the flag is decorative, next to the language name. */
  alt: string;
  className?: string;
};

/** A flag cut round, with the theme's ink border. */
export const RoundFlag = ({ flag, alt, className }: Props) => (
  <span
    className={cn(
      "border-ink inline-flex size-5 shrink-0 overflow-hidden rounded-full border-2",
      className,
    )}
  >
    <Image src={flag} alt={alt} title={alt || undefined} className="size-full object-cover" />
  </span>
);

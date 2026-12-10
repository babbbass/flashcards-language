import type { StaticImageData } from "next/image";
import esFlag from "@/assets/svg/flags/es.svg";
import gbFlag from "@/assets/svg/flags/gb.svg";
import { RoundFlag } from "@/components/round-flag";
import type { LanguageCode } from "@/lib/languages";

/*
 * Language → flag. Flag files are named by ISO 3166-1 country code (gb, es),
 * not by language code, since a language can map to several countries.
 * Typed as a Record over LanguageCode: adding a language without its flag fails the typecheck.
 */
const FLAGS: Record<LanguageCode, StaticImageData> = {
  en: gbFlag,
  es: esFlag,
};

type Props = {
  code: LanguageCode;
  className?: string;
};

/** Circular flag icon. Decorative (empty alt): always pair it with the language name. */
export const LanguageFlag = ({ code, className }: Props) => (
  <RoundFlag flag={FLAGS[code]} alt="" className={className} />
);

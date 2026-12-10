import type { StaticImageData } from "next/image";
import frFlag from "@/assets/svg/flags/fr.svg";
import { RoundFlag } from "@/components/round-flag";

/** Flags of the languages users speak. One without a flag is named in writing. */
const NATIVE_FLAGS = new Map<string, StaticImageData>([["fr", frFlag]]);

type Props = {
  nativeLanguage: string;
  /** Name of that language in the interface: what the flag stands for. */
  name: string;
};

/** Says that a field is to be written in the user's own language. */
export const NativeLanguageMark = ({ nativeLanguage, name }: Props) => {
  const flag = NATIVE_FLAGS.get(nativeLanguage);

  return flag ? <RoundFlag flag={flag} alt={name} /> : <span>({name})</span>;
};

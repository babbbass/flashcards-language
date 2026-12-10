import { Share, SquarePlus } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  strings: Dictionary["install"]["iosSteps"];
};

const STEPS = [
  { key: "share", icon: Share },
  { key: "add", icon: SquarePlus },
] as const;

/** How to install on iOS, where only the user can do it. */
const IosInstallSteps = ({ strings }: Props) => (
  <ol className="flex flex-col gap-2 text-sm font-bold">
    {STEPS.map(({ key, icon: Icon }) => (
      <li key={key} className="flex items-center gap-3">
        <Icon aria-hidden="true" className="size-5 shrink-0" />
        {strings[key]}
      </li>
    ))}
  </ol>
);

export default IosInstallSteps;

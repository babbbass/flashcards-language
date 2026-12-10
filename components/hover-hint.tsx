"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";

type Props = {
  /** What the control does. The control keeps its own accessible name. */
  text: string;
  /** The link or button being explained. */
  children: ReactElement;
};

const OPEN_DELAY_IN_MILLISECONDS = 200;

/** Tooltip under an icon-only control, on mouse hover and keyboard focus (never on touch). */
const HoverHint = ({ text, children }: Props) => (
  <Tooltip.Root>
    <Tooltip.Trigger delay={OPEN_DELAY_IN_MILLISECONDS} render={children} />
    <Tooltip.Portal>
      <Tooltip.Positioner side="bottom" sideOffset={8} collisionPadding={8} className="z-30">
        <Tooltip.Popup className="bg-foreground text-background motion-safe:animate-in motion-safe:fade-in rounded-lg px-2.5 py-1.5 text-xs font-bold">
          {text}
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  </Tooltip.Root>
);

export default HoverHint;

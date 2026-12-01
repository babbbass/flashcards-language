import { drawAppIconCard } from "@/components/pwa/draw-app-icon-card";
import { CARD, FRONT_CARD_X } from "@/lib/pwa/app-icon-geometry";
import { BRAND_COLORS } from "@/lib/pwa/brand";

const SHADOW_OFFSET = 6;

const TEXT_LINE_HEIGHT = 7;

const TEXT_INSET = 8;

/** Lines of "text" on the card, top to bottom. */
const TEXT_LINES = [
  { y: 33, width: 29, fill: BRAND_COLORS.esYellow },
  { y: 46, width: 36, fill: BRAND_COLORS.ink },
  { y: 59, width: 22, fill: BRAND_COLORS.ink },
] as const;

/**
 * The upright white card in front, with its hard offset shadow (`shadow-brutal`) and its
 * text. A drawing function, like `drawAppIconCard` (Satori: native SVG elements only).
 */
export const drawAppIconFrontCard = () => (
  <g key="front-card">
    <rect
      x={FRONT_CARD_X + SHADOW_OFFSET}
      y={CARD.y + SHADOW_OFFSET}
      width={CARD.width}
      height={CARD.height}
      rx={CARD.radius}
      fill={BRAND_COLORS.ink}
    />
    {drawAppIconCard({ x: FRONT_CARD_X, fill: BRAND_COLORS.card, rotationDegrees: 0 })}
    {TEXT_LINES.map((line) => (
      <rect
        key={line.y}
        x={FRONT_CARD_X + TEXT_INSET}
        y={line.y}
        width={line.width}
        height={TEXT_LINE_HEIGHT}
        rx={TEXT_LINE_HEIGHT / 2}
        fill={line.fill}
      />
    ))}
  </g>
);

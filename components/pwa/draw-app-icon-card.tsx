import { CARD } from "@/lib/pwa/app-icon-geometry";
import { BRAND_COLORS } from "@/lib/pwa/brand";

type Card = {
  x: number;
  fill: string;
  /** Turn around the card's own centre; 0 keeps it upright. */
  rotationDegrees: number;
};

/**
 * One inked card of the app icon. A drawing function, not a component: Satori only accepts
 * native SVG elements inside `<svg>`, so it is called (`drawAppIconCard(card)`), never
 * rendered as `<AppIconCard />`.
 */
export const drawAppIconCard = ({ x, fill, rotationDegrees }: Card) => {
  const centerX = x + CARD.width / 2;
  const centerY = CARD.y + CARD.height / 2;

  return (
    <rect
      key={`card-${x}`}
      x={x}
      y={CARD.y}
      width={CARD.width}
      height={CARD.height}
      rx={CARD.radius}
      fill={fill}
      stroke={BRAND_COLORS.ink}
      strokeWidth={CARD.strokeWidth}
      transform={`rotate(${rotationDegrees} ${centerX} ${centerY})`}
    />
  );
};

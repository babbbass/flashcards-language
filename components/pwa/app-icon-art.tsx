import { BRAND_COLORS } from "@/lib/pwa/brand";

type Props = {
  /** Side of the square image, in pixels. */
  size: number;
  /**
   * Share of the side the card stack takes: inside the central safe zone, since Android
   * masks install icons to a circle or a squircle.
   */
  contentScale: number;
};

/** The drawing's own square: every coordinate below is in these units, whatever the size. */
const ART_SIDE = 100;

const CARD = { width: 52, height: 78, y: 11, radius: 6 } as const;
const STROKE = 4.5;
const SHADOW_OFFSET = 6;

/** Fanned cards behind the front one, each turned around its own centre. */
const BACK_CARDS = [
  { color: BRAND_COLORS.esRed, x: 2, rotate: -16 },
  { color: BRAND_COLORS.ukBlue, x: 42, rotate: 16 },
] as const;

const FRONT_CARD_X = (ART_SIDE - CARD.width) / 2;

/** Lines of "text" on the front card, top to bottom. */
const TEXT_LINES = [
  { y: 33, width: 29, color: BRAND_COLORS.esYellow },
  { y: 46, width: 36, color: BRAND_COLORS.ink },
  { y: 59, width: 22, color: BRAND_COLORS.ink },
] as const;

const TEXT_LINE_HEIGHT = 7;
const TEXT_INSET = 8;

/**
 * The app icon, for `ImageResponse`: a fan of neo-brutalist cards in the flag colors, the
 * front one with lines of text, on the cream paper of the theme. Drawn once on a 100×100
 * grid: the SVG scales it to any size. The view box grows around the drawing so it takes
 * `contentScale` of the image (the safe zone margin).
 */
export const AppIconArt = ({ size, contentScale }: Props) => {
  const viewSide = ART_SIDE / contentScale;
  const margin = (viewSide - ART_SIDE) / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-margin} ${-margin} ${viewSide} ${viewSide}`}
      xmlns="http://www.w3.org/2000/svg"
      // Named without <title>: Satori would draw its text into the image
      role="img"
      aria-label="Flashcards"
    >
      <rect x={-margin} y={-margin} width={viewSide} height={viewSide} fill={BRAND_COLORS.paper} />
      {BACK_CARDS.map((card) => (
        <rect
          key={card.color}
          x={card.x}
          y={CARD.y}
          width={CARD.width}
          height={CARD.height}
          rx={CARD.radius}
          fill={card.color}
          stroke={BRAND_COLORS.ink}
          strokeWidth={STROKE}
          transform={`rotate(${card.rotate} ${card.x + CARD.width / 2} ${ART_SIDE / 2})`}
        />
      ))}
      {/* Hard offset shadow of the front card (shadow-brutal) */}
      <rect
        x={FRONT_CARD_X + SHADOW_OFFSET}
        y={CARD.y + SHADOW_OFFSET}
        width={CARD.width}
        height={CARD.height}
        rx={CARD.radius}
        fill={BRAND_COLORS.ink}
      />
      <rect
        x={FRONT_CARD_X}
        y={CARD.y}
        width={CARD.width}
        height={CARD.height}
        rx={CARD.radius}
        fill={BRAND_COLORS.card}
        stroke={BRAND_COLORS.ink}
        strokeWidth={STROKE}
      />
      {TEXT_LINES.map((line) => (
        <rect
          key={line.y}
          x={FRONT_CARD_X + TEXT_INSET}
          y={line.y}
          width={line.width}
          height={TEXT_LINE_HEIGHT}
          rx={TEXT_LINE_HEIGHT / 2}
          fill={line.color}
        />
      ))}
    </svg>
  );
};

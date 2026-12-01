import { BRAND_COLORS } from "@/lib/pwa/brand";

type Props = {
  /** Side of the square image, in pixels. */
  size: number;
  /**
   * Share of the side the card stack takes. Large icons keep it inside the central safe
   * zone (Android masks them to a circle or a squircle); the favicon fills its few pixels.
   */
  contentScale: number;
};

/** One card of the fanned stack, as a fraction of the stack's side. */
const STACK = [
  { color: BRAND_COLORS.esRed, rotate: -16, left: 0.02 },
  { color: BRAND_COLORS.ukBlue, rotate: 16, left: 0.42 },
] as const;

const CARD_WIDTH = 0.52;
const CARD_HEIGHT = 0.78;

/**
 * The app icon, drawn for `ImageResponse` (flexbox only): a fan of neo-brutalist cards in
 * the flag colors, the front one with lines of text, on the cream paper of the theme.
 */
export const AppIconArt = ({ size, contentScale }: Props) => {
  const stack = size * contentScale;
  const border = Math.max(1, Math.round(stack * 0.045));
  const radius = stack * 0.08;
  const cardStyle = {
    position: "absolute",
    top: stack * ((1 - CARD_HEIGHT) / 2),
    width: stack * CARD_WIDTH,
    height: stack * CARD_HEIGHT,
    border: `${border}px solid ${BRAND_COLORS.ink}`,
    borderRadius: radius,
  } as const;
  const lineStyle = { height: border * 1.6, borderRadius: border, background: BRAND_COLORS.ink };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BRAND_COLORS.paper,
      }}
    >
      <div style={{ position: "relative", display: "flex", width: stack, height: stack }}>
        {STACK.map((card) => (
          <div
            key={card.color}
            style={{
              ...cardStyle,
              left: stack * card.left,
              background: card.color,
              transform: `rotate(${card.rotate}deg)`,
            }}
          />
        ))}
        <div
          style={{
            ...cardStyle,
            left: stack * ((1 - CARD_WIDTH) / 2),
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: stack * 0.06,
            padding: stack * 0.08,
            background: BRAND_COLORS.card,
            boxShadow: `${border * 1.5}px ${border * 1.5}px 0 ${BRAND_COLORS.ink}`,
          }}
        >
          <div style={{ ...lineStyle, width: "80%", background: BRAND_COLORS.esYellow }} />
          <div style={{ ...lineStyle, width: "100%" }} />
          <div style={{ ...lineStyle, width: "60%" }} />
        </div>
      </div>
    </div>
  );
};

import { drawAppIconCard } from "@/components/pwa/draw-app-icon-card";
import { drawAppIconFrontCard } from "@/components/pwa/draw-app-icon-front-card";
import { ART_SIDE, BACK_CARDS } from "@/lib/pwa/app-icon-geometry";
import { APP_NAME, BRAND_COLORS } from "@/lib/pwa/brand";

type Props = {
  sideInPixels: number;
  /** Share of the image the drawing takes; the rest is margin, kept clear of Android's mask. */
  safeZoneScale: number;
};

/**
 * The app icon, for `ImageResponse`: a fan of neo-brutalist cards in the flag colors on the
 * cream paper of the theme. Drawn once on its own grid; the view box grows around it to
 * leave the safe zone margin, and scales the whole to the image size.
 */
export const AppIconArt = ({ sideInPixels, safeZoneScale }: Props) => {
  const viewBoxSide = ART_SIDE / safeZoneScale;
  const margin = (viewBoxSide - ART_SIDE) / 2;

  return (
    <svg
      width={sideInPixels}
      height={sideInPixels}
      viewBox={`${-margin} ${-margin} ${viewBoxSide} ${viewBoxSide}`}
      xmlns="http://www.w3.org/2000/svg"
      // Named without <title>: Satori would draw its text into the image
      role="img"
      aria-label={APP_NAME}
    >
      <rect
        x={-margin}
        y={-margin}
        width={viewBoxSide}
        height={viewBoxSide}
        fill={BRAND_COLORS.paper}
      />
      {BACK_CARDS.map(drawAppIconCard)}
      {drawAppIconFrontCard()}
    </svg>
  );
};

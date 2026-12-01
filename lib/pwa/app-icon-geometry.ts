import { BRAND_COLORS } from "@/lib/pwa/brand";

/**
 * Geometry of the app icon drawing, in the units of its own square grid: the SVG view box
 * scales these numbers to any image size.
 */
export const ART_SIDE = 100;

export const CARD = { width: 52, height: 78, y: 11, radius: 6, strokeWidth: 4.5 } as const;

export const FRONT_CARD_X = (ART_SIDE - CARD.width) / 2;

/** Cards fanned out behind the front one, each turned around its own centre. */
export const BACK_CARDS = [
  { fill: BRAND_COLORS.esRed, x: 2, rotationDegrees: -16 },
  { fill: BRAND_COLORS.ukBlue, x: 42, rotationDegrees: 16 },
] as const;

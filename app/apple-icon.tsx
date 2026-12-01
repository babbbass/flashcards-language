import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/pwa/app-icon-art";

const SIDE_IN_PIXELS = 180;

// iOS only rounds the corners: less margin than the install icons Android masks
const SAFE_ZONE_SCALE = 0.72;

export const size = { width: SIDE_IN_PIXELS, height: SIDE_IN_PIXELS };
export const contentType = "image/png";

/** Home screen icon on iOS (opaque: iOS fills transparency in black and rounds the corners). */
const AppleIcon = () =>
  new ImageResponse(<AppIconArt sideInPixels={SIDE_IN_PIXELS} safeZoneScale={SAFE_ZONE_SCALE} />, {
    ...size,
  });

export default AppleIcon;

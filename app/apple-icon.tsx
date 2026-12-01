import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/pwa/app-icon-art";

const SIZE = 180;

export const size = { width: SIZE, height: SIZE };
export const contentType = "image/png";

/** Home screen icon on iOS (opaque: iOS fills transparency in black and rounds the corners). */
const AppleIcon = () =>
  new ImageResponse(<AppIconArt size={SIZE} contentScale={0.72} />, { ...size });

export default AppleIcon;

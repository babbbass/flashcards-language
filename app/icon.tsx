import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/pwa/app-icon-art";
import { APP_ICONS } from "@/lib/pwa/app-icons";

export const generateImageMetadata = () =>
  APP_ICONS.map(({ id, sideInPixels }) => ({
    id,
    size: { width: sideInPixels, height: sideInPixels },
    contentType: "image/png",
  }));

type Props = {
  id: Promise<string>;
};

/** Install icons (web app manifest), drawn from code: no binary to keep in sync. */
const Icon = async ({ id }: Props) => {
  const iconId = await id;
  const icon = APP_ICONS.find((appIcon) => appIcon.id === iconId) ?? APP_ICONS[0];

  return new ImageResponse(
    <AppIconArt sideInPixels={icon.sideInPixels} safeZoneScale={icon.safeZoneScale} />,
    { width: icon.sideInPixels, height: icon.sideInPixels },
  );
};

export default Icon;

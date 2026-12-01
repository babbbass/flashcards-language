import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/pwa/app-icon-art";
import { APP_ICONS } from "@/lib/pwa/app-icons";

export const generateImageMetadata = () =>
  APP_ICONS.map(({ id, size }) => ({
    id,
    size: { width: size, height: size },
    contentType: "image/png",
  }));

type Props = {
  id: Promise<string>;
};

/** Favicon and install icons (web app manifest), drawn from code: no binary to keep in sync. */
const Icon = async ({ id }: Props) => {
  const iconId = await id;
  const icon = APP_ICONS.find((appIcon) => appIcon.id === iconId) ?? APP_ICONS[0];

  return new ImageResponse(<AppIconArt size={icon.size} contentScale={icon.contentScale} />, {
    width: icon.size,
    height: icon.size,
  });
};

export default Icon;

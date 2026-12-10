import { z } from "zod";
import { Direction } from "@/generated/prisma/enums";
import { isUiLocale } from "@/lib/i18n/ui-locales";
import { isTimeZone } from "@/lib/profile/time-zones";

/** What the settings form of the profile saves on the `User` row. */
export const reviewSettingsSchema = z.object({
  uiLanguage: z.string().refine(isUiLocale),
  reviewDirection: z.enum(Direction),
  timezone: z.string().refine(isTimeZone),
});

export type ReviewSettings = z.infer<typeof reviewSettingsSchema>;

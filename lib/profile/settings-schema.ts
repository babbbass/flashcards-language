import { z } from "zod";
import { Direction } from "@/generated/prisma/enums";
import { isTimeZone } from "@/lib/profile/time-zones";

/** What the review settings form saves on the `User` row. */
export const reviewSettingsSchema = z.object({
  reviewDirection: z.enum(Direction),
  timezone: z.string().refine(isTimeZone),
});

export type ReviewSettings = z.infer<typeof reviewSettingsSchema>;

"use server";

import { refresh } from "next/cache";
import { requireUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/prisma";
import { reviewSettingsSchema } from "@/lib/profile/settings-schema";
import type { ReviewSettingsState } from "@/lib/profile/settings-state";

/**
 * Saves the settings of the signed-in user: interface language (the page reloads in it, see
 * `UiLocaleSync`), card direction (Review reads it on the next session; schedules are shared
 * by both directions) and time zone (streak days).
 */
export const saveReviewSettings = async (
  _previousState: ReviewSettingsState,
  formData: FormData,
): Promise<ReviewSettingsState> => {
  const user = await requireUser();
  const parsed = reviewSettingsSchema.safeParse({
    uiLanguage: formData.get("uiLanguage"),
    reviewDirection: formData.get("reviewDirection"),
    timezone: formData.get("timezone"),
  });
  if (!parsed.success) {
    return { status: "invalid" };
  }

  try {
    await prisma.user.update({ where: { id: user.id }, data: parsed.data });
  } catch (error) {
    // Shown to the user as "could not be saved"; logged for us
    console.error(new Error("saveReviewSettings: saving the settings failed", { cause: error }));
    return { status: "failed" };
  }

  // Counters (streak, due reviews) follow the new settings at once
  refresh();
  return { status: "saved" };
};

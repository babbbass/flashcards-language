import "server-only";
import { prisma } from "@/lib/prisma";
import { MONTHLY_CREDIT_LIMIT } from "@/lib/speech/config";

/** The calendar month the credits are counted in (UTC), e.g. "2026-12". */
export const currentMonth = (now = new Date()) => now.toISOString().slice(0, 7);

/**
 * Takes credits from the month's cap before spending them, in one conditional update so two
 * requests cannot both take the last ones. `false`: not enough left.
 */
export const reserveCredits = async (month: string, credits: number) => {
  await prisma.speechUsage.upsert({ where: { month }, create: { month }, update: {} });
  const { count } = await prisma.speechUsage.updateMany({
    where: { month, credits: { lte: MONTHLY_CREDIT_LIMIT - credits } },
    data: { credits: { increment: credits } },
  });
  return count === 1;
};

/** Corrects a reservation: negative gives credits back. */
export const adjustCredits = async (month: string, credits: number) => {
  if (credits !== 0) {
    await prisma.speechUsage.update({
      where: { month },
      data: { credits: { increment: credits } },
    });
  }
};

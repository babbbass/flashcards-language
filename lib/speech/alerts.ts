import "server-only";
import { prisma } from "@/lib/prisma";
import { sendAlertEmail } from "@/lib/speech/alert-email";
import { MONTHLY_CREDIT_LIMIT, MONTHLY_CREDIT_WARNING } from "@/lib/speech/config";

const ALERTS = [
  {
    sentField: "warningSentAt",
    threshold: MONTHLY_CREDIT_WARNING,
    subject: "Flashcards voice: warning, credits running low",
    text: `${MONTHLY_CREDIT_WARNING} of the ${MONTHLY_CREDIT_LIMIT} ElevenLabs credits of the month are used.`,
  },
  {
    sentField: "limitSentAt",
    threshold: MONTHLY_CREDIT_LIMIT,
    subject: "Flashcards voice: monthly limit reached",
    text: `The ${MONTHLY_CREDIT_LIMIT} ElevenLabs credits of the month are used. New texts are read by the browser's free voice until next month; audio already generated still plays.`,
  },
] as const;

/**
 * Sends the alerts the month has reached and not sent yet. Each is marked as sent before
 * sending, so parallel requests send it once, and unmarked if sending fails.
 * `limitReached`: a text was refused, which counts even a few credits short of the cap.
 */
export const sendDueAlerts = async (month: string, { limitReached = false } = {}) => {
  for (const { sentField, threshold, subject, text } of ALERTS) {
    const isForced = limitReached && threshold === MONTHLY_CREDIT_LIMIT;
    const { count } = await prisma.speechUsage.updateMany({
      where: { month, [sentField]: null, ...(!isForced && { credits: { gte: threshold } }) },
      data: { [sentField]: new Date() },
    });
    if (count === 0) {
      continue;
    }
    try {
      await sendAlertEmail({ subject, text });
    } catch (error) {
      console.error(error);
      await prisma.speechUsage.update({ where: { month }, data: { [sentField]: null } });
    }
  }
};

import "server-only";
import { createHash } from "node:crypto";
import { after } from "next/server";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import { sendDueAlerts } from "@/lib/speech/alerts";
import { CREDITS_PER_CHARACTER, DEFAULT_VOICE_ID, SPEECH_MODEL } from "@/lib/speech/config";
import { synthesizeSpeech } from "@/lib/speech/elevenlabs";
import { adjustCredits, currentMonth, reserveCredits } from "@/lib/speech/quota";

/**
 * The MP3 of a text: from the cache, otherwise generated (and paid for) once then cached.
 * `null` when it cannot be (no API key, monthly cap reached, ElevenLabs failing): the
 * browser then reads the text itself.
 */
export const getSpeechAudio = async (text: string, code: LanguageCode) => {
  const voiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const key = createHash("sha256")
    .update(JSON.stringify([voiceId, SPEECH_MODEL, code, text]))
    .digest("hex");

  const clip = await prisma.speechClip.findUnique({ where: { key } });
  if (clip) {
    return clip.audio;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return null;
  }

  const month = currentMonth();
  const estimate = Math.ceil(text.length * CREDITS_PER_CHARACTER);
  if (!(await reserveCredits(month, estimate))) {
    after(() => sendDueAlerts(month, { limitReached: true }));
    return null;
  }

  try {
    const { audio, credits } = await synthesizeSpeech({ apiKey, voiceId, text, code });
    await adjustCredits(month, (credits ?? estimate) - estimate);
    await prisma.speechClip.upsert({ where: { key }, create: { key, audio }, update: {} });
    after(() => sendDueAlerts(month));
    return audio;
  } catch (error) {
    console.error(error);
    await adjustCredits(month, -estimate);
    return null;
  }
};

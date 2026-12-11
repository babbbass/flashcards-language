import "server-only";
import { createHash } from "node:crypto";
import { after } from "next/server";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import { sendDueAlerts } from "@/lib/speech/alerts";
import { CREDITS_PER_CHARACTER, SPEECH_MODEL } from "@/lib/speech/config";
import { synthesizeSpeech } from "@/lib/speech/elevenlabs";
import { adjustCredits, currentMonth, reserveCredits } from "@/lib/speech/quota";

type Clip = { key: string; voiceId: string; text: string; code: LanguageCode };

/**
 * Pays for a text and caches it. `null`: it could not be generated, and the reserved credits
 * are given back (ElevenLabs may still charge a request that timed out).
 */
const generateClip = async ({ key, voiceId, text, code }: Clip) => {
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

  let speech: Awaited<ReturnType<typeof synthesizeSpeech>>;
  try {
    speech = await synthesizeSpeech({ apiKey, voiceId, text, code });
  } catch (error) {
    console.error(error);
    await adjustCredits(month, -estimate);
    return null;
  }

  // The audio is paid for from here on: a failing database must not lose it or refund it
  const { audio, credits } = speech;
  await adjustCredits(month, (credits ?? estimate) - estimate).catch(console.error);
  await prisma.speechClip
    .upsert({ where: { key }, create: { key, audio }, update: {} })
    .catch(console.error);
  after(() => sendDueAlerts(month));
  return audio;
};

const loadClip = async (clip: Clip) => {
  const cached = await prisma.speechClip.findUnique({ where: { key: clip.key } });
  return cached ? cached.audio : generateClip(clip);
};

/** Clips being loaded by this server instance, so repeated taps pay for a text once. */
const pendingClips = new Map<string, ReturnType<typeof loadClip>>();

/**
 * The MP3 of a text: from the cache, otherwise generated (and paid for) once then cached.
 * `null` when it cannot be (voice not configured, monthly cap reached, ElevenLabs failing):
 * the browser then reads the text itself.
 */
export const getSpeechAudio = async (text: string, code: LanguageCode) => {
  const voiceId = process.env.ELEVENLABS_VOICE_ID;
  if (!voiceId) {
    return null;
  }
  const key = createHash("sha256")
    .update(JSON.stringify([voiceId, SPEECH_MODEL, code, text]))
    .digest("hex");

  const pending = pendingClips.get(key);
  if (pending) {
    return pending;
  }
  const loading = loadClip({ key, voiceId, text, code }).finally(() => pendingClips.delete(key));
  pendingClips.set(key, loading);
  return loading;
};

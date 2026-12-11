import "server-only";
import type { LanguageCode } from "@/lib/languages";
import { SPEECH_MODEL } from "@/lib/speech/config";

type SpeechOrder = { apiKey: string; voiceId: string; text: string; code: LanguageCode };

/** One paid call to ElevenLabs. `credits` is what it says it charged, when it says so. */
export const synthesizeSpeech = async ({ apiKey, voiceId, text, code }: SpeechOrder) => {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_64`,
    {
      method: "POST",
      headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: SPEECH_MODEL, language_code: code }),
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (!response.ok) {
    throw new Error(`ElevenLabs answered ${response.status}: ${await response.text()}`);
  }
  const cost = Number(response.headers.get("character-cost") ?? Number.NaN);
  return {
    audio: new Uint8Array(await response.arrayBuffer()),
    credits: Number.isFinite(cost) ? Math.ceil(cost) : null,
  };
};

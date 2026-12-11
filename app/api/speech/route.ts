import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth/current-user";
import { ownedOrShared } from "@/lib/cards/visibility";
import { isLanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import { audioResponse } from "@/lib/speech/audio-response";
import { SPEECH_PARTS } from "@/lib/speech/routes";
import { getSpeechAudio } from "@/lib/speech/speech-audio";

const speechRequestSchema = z.object({ card: z.string().min(1), part: z.enum(SPEECH_PARTS) });

/**
 * Audio of a card's word or example. It takes a card, never a text, so nobody can spend the
 * credits on something else than the cards they can see. 503: use the browser's voice.
 */
export const GET = async (request: NextRequest) => {
  const user = await requireUser();
  const query = speechRequestSchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!query.success) {
    return new Response(null, { status: 400 });
  }

  const card = await prisma.card.findFirst({
    where: { id: query.data.card, ...ownedOrShared(user.id) },
    select: { term: true, example: true, deck: { select: { languageCode: true } } },
  });
  const text = card?.[query.data.part];
  if (!card || !text || !isLanguageCode(card.deck.languageCode)) {
    return new Response(null, { status: 404 });
  }

  const audio = await getSpeechAudio(text, card.deck.languageCode);
  return audio
    ? audioResponse(audio, request.headers.get("range"))
    : new Response(null, { status: 503 });
};

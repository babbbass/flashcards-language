/** The parts of a card that can be listened to: its texts in the studied language. */
export const SPEECH_PARTS = ["term", "example"] as const;

export type SpeechPart = (typeof SPEECH_PARTS)[number];

export const SPEECH_PATH = "/api/speech";

export const speechHref = (cardId: string, part: SpeechPart) =>
  `${SPEECH_PATH}?${new URLSearchParams({ card: cardId, part })}`;

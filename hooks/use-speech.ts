"use client";

import { LANGUAGES, type LanguageCode } from "@/lib/languages";
import { pickVoice } from "@/lib/speech/pick-voice";

/** The clip being played, shared by every button so two never talk over each other. */
let currentClip: HTMLAudioElement | null = null;

/**
 * Reads a text aloud: plays its generated audio (`source`), and falls back to the browser's
 * own free voice (Web Speech API) when there is none to play.
 */
const useSpeech = (code: LanguageCode) => {
  const speakWithBrowser = (text: string) => {
    if (!("speechSynthesis" in window)) {
      return;
    }
    const locale = LANGUAGES.find((language) => language.code === code)?.ttsLocale ?? code;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    const voice = pickVoice(window.speechSynthesis.getVoices(), locale);
    if (voice) {
      utterance.voice = voice;
    }
    window.speechSynthesis.speak(utterance);
  };

  const speak = (text: string, source: string) => {
    // A new tap replaces what is being read
    currentClip?.pause();
    window.speechSynthesis?.cancel();

    const clip = new Audio(source);
    currentClip = clip;
    clip.play().catch(() => {
      // Also rejected when a later tap paused this clip: only the latest one falls back
      if (currentClip === clip) {
        speakWithBrowser(text);
      }
    });
  };

  return { speak };
};

export default useSpeech;

import { pickVoice } from "@/lib/speech/pick-voice";

const american = { lang: "en-US" };
const british = { lang: "en_GB" };
const spanish = { lang: "es-ES" };

describe("pickVoice", () => {
  it("prefers the voice of the exact region", () => {
    expect(pickVoice([american, british, spanish], "en-GB")).toBe(british);
  });

  it("falls back to another voice of the same language", () => {
    expect(pickVoice([spanish, american], "en-GB")).toBe(american);
  });

  it("picks nothing when no voice speaks the language", () => {
    expect(pickVoice([spanish], "en-GB")).toBeUndefined();
  });
});

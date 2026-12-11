/** @jest-environment node */
import { prisma } from "@/lib/prisma";
import { sendDueAlerts } from "@/lib/speech/alerts";
import { synthesizeSpeech } from "@/lib/speech/elevenlabs";
import { adjustCredits, reserveCredits } from "@/lib/speech/quota";
import { getSpeechAudio } from "@/lib/speech/speech-audio";

jest.mock("server-only", () => ({}));
jest.mock("next/server", () => ({ after: (task: () => unknown) => task() }));
jest.mock("@/lib/prisma", () => ({
  prisma: { speechClip: { findUnique: jest.fn(), upsert: jest.fn() } },
}));
jest.mock("@/lib/speech/alerts", () => ({ sendDueAlerts: jest.fn() }));
jest.mock("@/lib/speech/elevenlabs", () => ({ synthesizeSpeech: jest.fn() }));
jest.mock("@/lib/speech/quota", () => ({
  currentMonth: () => "2026-12",
  reserveCredits: jest.fn(),
  adjustCredits: jest.fn(),
}));

const audio = new Uint8Array([1, 2, 3]);

describe("getSpeechAudio", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    process.env.ELEVENLABS_API_KEY = "test-key";
  });

  it("serves a cached text without spending anything", async () => {
    jest.mocked(prisma.speechClip.findUnique).mockResolvedValue({
      key: "key",
      audio,
      createdAt: new Date(),
    });

    expect(await getSpeechAudio("Thank you", "en")).toBe(audio);
    expect(reserveCredits).not.toHaveBeenCalled();
    expect(synthesizeSpeech).not.toHaveBeenCalled();
  });

  it("generates and caches a new text, counting what was really charged", async () => {
    jest.mocked(reserveCredits).mockResolvedValue(true);
    jest.mocked(synthesizeSpeech).mockResolvedValue({ audio, credits: 9 });

    expect(await getSpeechAudio("Thank you", "en")).toBe(audio);
    expect(reserveCredits).toHaveBeenCalledWith("2026-12", 5);
    expect(adjustCredits).toHaveBeenCalledWith("2026-12", 4);
    expect(prisma.speechClip.upsert).toHaveBeenCalled();
    expect(sendDueAlerts).toHaveBeenCalledWith("2026-12");
  });

  it("generates nothing once the cap is reached, and alerts", async () => {
    jest.mocked(reserveCredits).mockResolvedValue(false);

    expect(await getSpeechAudio("Thank you", "en")).toBeNull();
    expect(synthesizeSpeech).not.toHaveBeenCalled();
    expect(sendDueAlerts).toHaveBeenCalledWith("2026-12", { limitReached: true });
  });

  it("gives the credits back when ElevenLabs fails", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.mocked(reserveCredits).mockResolvedValue(true);
    jest.mocked(synthesizeSpeech).mockRejectedValue(new Error("down"));

    expect(await getSpeechAudio("Thank you", "en")).toBeNull();
    expect(adjustCredits).toHaveBeenCalledWith("2026-12", -5);
  });
});

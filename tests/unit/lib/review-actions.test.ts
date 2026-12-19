/** @jest-environment node */
import { refresh } from "next/cache";
import { prisma } from "@/lib/prisma";
import { answerCard, discoverCard } from "@/lib/review/actions";

jest.mock("next/cache", () => ({ refresh: jest.fn() }));
jest.mock("@/lib/auth/current-user", () => ({
  requireUser: jest.fn(async () => ({
    id: "user-1",
    timezone: "Europe/Paris",
    reviewDirection: "FORWARD",
  })),
}));
jest.mock("@/lib/prisma", () => ({ prisma: { $transaction: jest.fn(async () => true) } }));

const answer = { code: "en", userCardId: "user-card-1", grade: "GOOD", reps: 3 } as const;

describe("review actions", () => {
  it("answerCard saves without re-rendering the page", async () => {
    await expect(answerCard(answer)).resolves.toEqual({ ok: true });

    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(refresh).not.toHaveBeenCalled();
  });

  it("answerCard keeps the answer as the card's category", async () => {
    const schedule = {
      due: new Date("2026-12-10T08:00:00Z"),
      stability: 3,
      difficulty: 5,
      scheduledDays: 1,
      learningSteps: 0,
      reps: 3,
      lapses: 0,
      state: "REVIEW",
      lastReview: new Date("2026-12-09T08:00:00Z"),
    };
    const updateMany = jest.fn(async () => ({ count: 1 }));
    const tx = {
      reviewState: { findFirst: async () => ({ id: "state-1", ...schedule }), updateMany },
      reviewLog: { create: jest.fn() },
      dailyActivity: { upsert: jest.fn() },
    };
    jest
      .mocked(prisma.$transaction)
      .mockImplementationOnce(async (run: unknown) =>
        typeof run === "function" ? run(tx) : undefined,
      );

    await expect(answerCard(answer)).resolves.toEqual({ ok: true });

    expect(updateMany).toHaveBeenCalledWith({
      where: { id: "state-1", reps: 3 },
      data: expect.objectContaining({ lastRating: "GOOD", reps: 4 }),
    });
  });

  it("discoverCard saves without re-rendering the page", async () => {
    await expect(discoverCard({ code: "en", userCardId: "user-card-1" })).resolves.toEqual({
      ok: true,
    });

    expect(refresh).not.toHaveBeenCalled();
  });

  it("refuses an invalid answer without touching the database", async () => {
    await expect(answerCard({ ...answer, reps: -1 })).resolves.toEqual({ ok: false });

    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});

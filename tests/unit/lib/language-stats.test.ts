/** @jest-environment node */
import { prisma } from "@/lib/prisma";
import { getLanguageStats } from "@/lib/stats/language-stats";

jest.mock("next/server", () => ({ connection: jest.fn(async () => {}) }));
jest.mock("@/lib/auth/current-user", () => ({
  requireUser: jest.fn(async () => ({ id: "user-1", timezone: "Europe/Paris" })),
}));
jest.mock("@/lib/prisma", () => ({
  prisma: {
    card: { count: jest.fn(async () => 12) },
    userCard: { count: jest.fn(async () => 5) },
    reviewState: { count: jest.fn() },
    dailyActivity: { findMany: jest.fn(async () => []) },
  },
}));

const NOW = new Date("2026-12-10T12:00:00Z");

describe("getLanguageStats", () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: NOW });
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  // Every query is a round trip to the database (they are sent one at a time)
  it("reads the counters in three queries", async () => {
    await expect(getLanguageStats("en")).resolves.toMatchObject({ inbox: 12, toReview: 5 });

    expect(prisma.card.count).toHaveBeenCalledTimes(1);
    expect(prisma.userCard.count).toHaveBeenCalledTimes(1);
    expect(prisma.dailyActivity.findMany).toHaveBeenCalledTimes(1);
    expect(prisma.reviewState.count).not.toHaveBeenCalled();
  });

  it("counts discoveries and due reviews together", async () => {
    await getLanguageStats("en");

    expect(prisma.userCard.count).toHaveBeenCalledWith({
      where: {
        userId: "user-1",
        status: "LEARNING",
        card: { deck: { languageCode: "en" }, OR: [{ ownerId: null }, { ownerId: "user-1" }] },
        OR: [
          { discoveredAt: null },
          { discoveredAt: { not: null }, reviewState: { due: { lte: NOW } } },
        ],
      },
    });
  });
});

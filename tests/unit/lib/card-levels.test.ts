/** @jest-environment node */
import { prisma } from "@/lib/prisma";
import { getCardLevelCounts } from "@/lib/stats/card-level-counts";
import { cardLevelTotals } from "@/lib/stats/card-levels";

jest.mock("@/lib/auth/current-user", () => ({
  requireUser: jest.fn(async () => ({ id: "user-1" })),
}));
jest.mock("@/lib/prisma", () => ({
  prisma: {
    reviewState: {
      groupBy: jest.fn(async () => [
        { lastRating: "AGAIN", _count: { _all: 2 } },
        { lastRating: "GOOD", _count: { _all: 5 } },
      ]),
    },
  },
}));

describe("card levels", () => {
  it("counts the cards per last answer, empty categories included", async () => {
    await expect(getCardLevelCounts("en")).resolves.toEqual({
      AGAIN: 2,
      HARD: 0,
      GOOD: 5,
      EASY: 0,
    });

    expect(prisma.reviewState.groupBy).toHaveBeenCalledTimes(1);
  });

  it("does not count a card last answered Again as known", () => {
    expect(cardLevelTotals({ AGAIN: 2, HARD: 1, GOOD: 5, EASY: 3 })).toEqual({
      studied: 11,
      known: 9,
    });
  });
});

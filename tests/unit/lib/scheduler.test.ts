import { type Grade, loadScheduler, staysInSession } from "@/lib/review/scheduler";

const NOW = new Date("2026-12-10T12:00:00Z");
const HOUR = 60 * 60 * 1000;

const hoursUntilDue = async (grade: Grade) => {
  const scheduler = await loadScheduler();
  const { schedule } = scheduler.review("card", scheduler.newSchedule(NOW), grade, NOW);
  return (schedule.due.getTime() - NOW.getTime()) / HOUR;
};

describe("review delays of a new card", () => {
  it.each([
    ["HARD", 12],
    ["GOOD", 24],
    ["EASY", 8 * 24],
  ] as const)("%s brings it back in %i hours", async (grade, hours) => {
    expect(await hoursUntilDue(grade)).toBeCloseTo(hours, 0);
  });

  it('only "Again" keeps a card in the session', () => {
    expect(staysInSession("AGAIN")).toBe(true);
    expect((["HARD", "GOOD", "EASY"] satisfies Grade[]).filter(staysInSession)).toEqual([]);
  });
});

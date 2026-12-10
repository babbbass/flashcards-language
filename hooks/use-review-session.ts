import { use, useEffect, useState } from "react";
import { useSaveQueue } from "@/hooks/use-save-queue";
import type { LanguageCode } from "@/lib/languages";
import { answerCard, discoverCard } from "@/lib/review/actions";
import { finishedCards } from "@/lib/review/finished-cards";
import type { SessionItem } from "@/lib/review/queries";
import { type Grade, LEARN_AHEAD_MS, loadScheduler } from "@/lib/review/scheduler";

/**
 * A review session in the browser: the queue moves on at once (optimistic), the same FSRS code
 * as the server decides whether a card comes back in this session, and the answers are saved
 * one after the other in the background (in order: a card's discovery before its first answer).
 * The server re-renders only when the session ends or the user leaves it.
 */
export const useReviewSession = (code: LanguageCode, initialItems: SessionItem[]) => {
  const scheduler = use(loadScheduler());
  const [queue, setQueue] = useState(initialItems);
  const [studied, setStudied] = useState<ReadonlySet<string>>(new Set());
  const { save, sync, saving, failed, upToDate } = useSaveQueue(initialItems);

  const current = queue.at(0);

  // Session over: fetch the badges and what became due meanwhile ("Keep going")
  const finished = current === undefined;
  useEffect(() => {
    if (finished) {
      sync();
    }
  }, [finished, sync]);

  // Leaving mid-session (unmount, or the tab hidden by Next): the badges must follow too
  useEffect(() => sync, [sync]);

  /** Drops the current card, and puts it back at the end of the queue when it returns soon. */
  const moveOn = (item: SessionItem, comesBack: SessionItem | null) => {
    setQueue(([, ...rest]) => (comesBack ? [...rest, comesBack] : rest));
    setStudied((ids) => new Set(ids).add(item.userCardId));
    if (!comesBack) {
      finishedCards.add();
    }
  };

  const discover = () => {
    if (current?.kind !== "discover") {
      return;
    }
    const { userCardId, card } = current;
    // Discovered: due at once, so it comes back after the cards already queued
    moveOn(current, {
      kind: "review",
      userCardId,
      card,
      schedule: scheduler.newSchedule(new Date()),
    });
    save(() => discoverCard({ code, userCardId }));
  };

  const answer = (grade: Grade) => {
    if (current?.kind !== "review") {
      return;
    }
    const now = new Date();
    const { userCardId, schedule: answered } = current;
    const { schedule } = scheduler.review(userCardId, answered, grade, now);
    const soon = schedule.due.getTime() - now.getTime() <= LEARN_AHEAD_MS;
    moveOn(current, soon ? { ...current, schedule } : null);
    save(() => answerCard({ code, userCardId, grade, reps: answered.reps }));
  };

  // Cards finished for this session: studied and no longer queued
  const queued = new Set(queue.map(({ userCardId }) => userCardId));
  const total = new Set([...studied, ...queued]).size;

  return {
    current,
    /** Next due date per answer for the current card, as of `now` (rating buttons). */
    preview: (item: Extract<SessionItem, { kind: "review" }>, now: Date) =>
      scheduler.preview(item.userCardId, item.schedule, now),
    progress: { done: total - queued.size, total },
    studied: studied.size,
    /** The server's queue reflects every answer given (safe to start over from it). */
    upToDate: !saving && upToDate,
    failed,
    discover,
    answer,
    /** Starts over with a fresh queue from the server ("Keep going"). */
    restart: (items: SessionItem[]) => {
      setQueue(items);
      setStudied(new Set());
    },
  };
};

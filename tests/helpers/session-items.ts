import type { SessionItem } from "@/lib/review/queries";

/** A card already learned and due: answering "Easy" sends it away for days. */
export const dueItem = (userCardId: string): SessionItem => ({
  kind: "review",
  userCardId,
  card: {
    id: `card-${userCardId}`,
    term: `term ${userCardId}`,
    translation: `translation ${userCardId}`,
    phonetic: null,
    example: null,
    exampleTranslation: null,
    note: null,
  },
  schedule: {
    due: new Date("2026-01-10T00:00:00Z"),
    stability: 5,
    difficulty: 5,
    scheduledDays: 5,
    learningSteps: 0,
    reps: 3,
    lapses: 0,
    state: "REVIEW",
    lastReview: new Date("2026-01-05T00:00:00Z"),
  },
});

/** A card just discovered, waiting for its first answer. */
export const newItem = (userCardId: string): SessionItem => ({
  ...dueItem(userCardId),
  kind: "review",
  schedule: {
    due: new Date("2026-01-10T00:00:00Z"),
    stability: 0,
    difficulty: 0,
    scheduledDays: 0,
    learningSteps: 0,
    reps: 0,
    lapses: 0,
    state: "NEW",
    lastReview: null,
  },
});

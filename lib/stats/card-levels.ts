import { GRADES, type Grade } from "@/lib/review/scheduler";

/** Cards per category. A card's category is the last of the four answers given in review. */
export type CardLevelCounts = Record<Grade, number>;

/** From "to relearn" to "easy": the stronger the color, the better the card is known. */
export const CARD_LEVEL_COLORS: Record<Grade, string> = {
  AGAIN: "bg-accent",
  HARD: "bg-primary-soft",
  GOOD: "bg-primary-medium",
  EASY: "bg-primary",
};

/**
 * Totals of the categories. `studied` = answered at least once; `known` leaves out the cards
 * whose last answer was "Again": the user has just said they did not remember them.
 */
export const cardLevelTotals = (levels: CardLevelCounts) => {
  const studied = GRADES.reduce((sum, grade) => sum + levels[grade], 0);
  return { studied, known: studied - levels.AGAIN };
};

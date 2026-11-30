import type { CardField } from "@/lib/cards/card-fields";

/** Why a field was refused; the form shows the dictionary's message for it. */
export type CardFieldError = "required" | "tooLong" | "invalid";

/** What was typed, sent back so a refused form keeps its values. */
export type CardFormValues = Partial<Record<CardField, string>>;

/**
 * Result of the "Add card" action, kept by `useActionState`:
 * - idle: nothing sent yet
 * - added: saved; the form empties itself for the next card
 * - invalid: the fields to fix, with the values to show again
 * - failed: the request itself was refused (unknown language) or the save failed
 */
export type AddCardState =
  | { status: "idle" }
  | { status: "added"; term: string }
  | {
      status: "invalid";
      errors: Partial<Record<CardField, CardFieldError>>;
      values: CardFormValues;
    }
  | { status: "failed"; values: CardFormValues };

export const ADD_CARD_INITIAL_STATE: AddCardState = { status: "idle" };

/** Values to show in the form: the refused ones, or empty fields after a save. */
export const formValuesOf = (state: AddCardState): CardFormValues =>
  state.status === "invalid" || state.status === "failed" ? state.values : {};

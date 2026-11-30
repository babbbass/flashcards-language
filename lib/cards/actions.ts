"use server";

import { refresh } from "next/cache";
import type { z } from "zod";
import { requireUser } from "@/lib/auth/current-user";
import type { AddCardState, CardFieldError, CardFormValues } from "@/lib/cards/add-card-state";
import { CARD_FIELDS, isCardField } from "@/lib/cards/card-fields";
import { cardContentSchema } from "@/lib/content/deck-schema";
import { ensurePersonalDeck } from "@/lib/decks/ensure-personal-deck";
import { languageCodeSchema } from "@/lib/language-schema";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";

/** The card fields of the submitted form, as typed (other entries are ignored). */
const readFormValues = (formData: FormData): CardFormValues =>
  Object.fromEntries(
    CARD_FIELDS.flatMap((field) => {
      const value = formData.get(field);
      return typeof value === "string" ? [[field, value]] : [];
    }),
  );

/** An empty or blank field means "not filled in": optional fields become undefined. */
const filledValues = (values: CardFormValues) =>
  Object.fromEntries(Object.entries(values).filter(([, value]) => value.trim() !== ""));

const errorKind = (issue: z.core.$ZodIssue): CardFieldError => {
  if (issue.code === "too_big") {
    return "tooLong";
  }
  // Missing required text: blank ("too_small" after trim) or absent ("invalid_type").
  // Anything else (e.g. an unknown part of speech, "invalid_value") is invalid.
  return issue.code === "too_small" || issue.code === "invalid_type" ? "required" : "invalid";
};

/** First problem of each field, as a dictionary key (zod's own messages are English). */
const fieldErrors = (issues: z.core.$ZodIssue[]) => {
  const errors: Extract<AddCardState, { status: "invalid" }>["errors"] = {};
  for (const issue of issues) {
    const [field] = issue.path;
    if (isCardField(field) && !errors[field]) {
      errors[field] = errorKind(issue);
    }
  }
  return errors;
};

/**
 * Saves a card written by the user: private (`ownerId`), no importer `key`, in their personal
 * deck for the language (created on first use). Having no `UserCard` yet, it shows up in the
 * Inbox like any new card. Validated here with the catalog's own schema: the browser's
 * `required` / `maxLength` are only a convenience.
 */
export const addCard = async (
  code: LanguageCode,
  _previousState: AddCardState,
  formData: FormData,
): Promise<AddCardState> => {
  const user = await requireUser();
  const values = readFormValues(formData);
  const language = languageCodeSchema.safeParse(code);
  if (!language.success) {
    return { status: "failed", values };
  }

  const parsed = cardContentSchema.safeParse(filledValues(values));
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error.issues), values };
  }

  try {
    const deck = await ensurePersonalDeck(user.id, language.data);
    await prisma.card.create({
      data: { ...parsed.data, deckId: deck.id, ownerId: user.id, key: null },
    });
  } catch (error) {
    // Shown to the user as "could not be saved" (values kept); logged for us
    console.error(new Error("addCard: saving the card failed", { cause: error }));
    return { status: "failed", values };
  }

  // Inbox badge and lists follow at once
  refresh();
  return { status: "added", term: parsed.data.term };
};

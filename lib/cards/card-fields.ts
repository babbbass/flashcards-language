import { PartOfSpeech } from "@/generated/prisma/enums";

/**
 * Text fields of a card, shared by the catalog files (importer) and the "Add card" form.
 * Plain data, no zod: the client imports it for the form's `maxLength` attributes.
 */
export const CARD_TEXT_FIELDS = [
  "term",
  "translation",
  "example",
  "exampleTranslation",
  "phonetic",
  "note",
] as const;

export type CardTextField = (typeof CARD_TEXT_FIELDS)[number];

export const CARD_FIELDS = [...CARD_TEXT_FIELDS, "partOfSpeech"] as const;

export type CardField = (typeof CARD_FIELDS)[number];

export const isCardField = (value: unknown): value is CardField =>
  CARD_FIELDS.some((field) => field === value);

/** Required text fields; the others may be left empty. */
export const REQUIRED_CARD_FIELDS = ["term", "translation"] as const satisfies CardTextField[];

/** Longest accepted value per text field, in characters. */
export const CARD_FIELD_MAX_LENGTH: Record<CardTextField, number> = {
  term: 200,
  translation: 200,
  example: 500,
  exampleTranslation: 500,
  phonetic: 100,
  note: 1000,
};

/** Values of `Card.partOfSpeech`, in the order the form lists them. */
export const PARTS_OF_SPEECH = Object.values(PartOfSpeech);

"use client";

import { useActionState, useEffect, useRef } from "react";
import { AddCardStatus } from "@/components/add-card/add-card-status";
import { CardTextField } from "@/components/add-card/card-text-field";
import { NativeLanguageMark } from "@/components/add-card/native-language-mark";
import { PartOfSpeechField } from "@/components/add-card/part-of-speech-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { addCard } from "@/lib/cards/actions";
import { ADD_CARD_INITIAL_STATE, formValuesOf } from "@/lib/cards/add-card-state";
import {
  type CardTextField as CardTextFieldName,
  REQUIRED_CARD_FIELDS,
} from "@/lib/cards/card-fields";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { LanguageCode } from "@/lib/languages";

type Props = {
  code: LanguageCode;
  nativeLanguage: string;
  nativeLanguageName: string;
  inboxHref: string;
  strings: Dictionary["addCard"]["form"];
};

/** Which language each text field is written in: the one studied, the user's own, or none (IPA). */
type FieldLanguage = "target" | "native" | "none";

/** Text fields in display order. The part of speech comes after them. */
const TEXT_FIELDS: {
  name: CardTextFieldName;
  multiline: boolean;
  language: FieldLanguage;
  /** A translation: its label carries the flag of the user's language. */
  isTranslation?: boolean;
}[] = [
  { name: "term", multiline: false, language: "target" },
  { name: "example", multiline: true, language: "target" },
  { name: "phonetic", multiline: false, language: "none" },
  { name: "translation", multiline: false, language: "native", isTranslation: true },
  { name: "exampleTranslation", multiline: true, language: "native", isTranslation: true },
  { name: "note", multiline: true, language: "native" },
];

const isRequired = (name: CardTextFieldName) =>
  REQUIRED_CARD_FIELDS.some((requiredField) => requiredField === name);

/**
 * "Add card" form, one card at a time. After a save the fields empty themselves and the term
 * field takes the focus again, ready for the next card; a refused form keeps what was typed.
 */
export const AddCardForm = ({
  code,
  nativeLanguage,
  nativeLanguageName,
  inboxHref,
  strings,
}: Props) => {
  const [state, formAction, pending] = useActionState(
    addCard.bind(null, code),
    ADD_CARD_INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const values = formValuesOf(state);
  const errors = state.status === "invalid" ? state.errors : {};
  const fieldLanguages: Record<FieldLanguage, string | undefined> = {
    target: code,
    native: nativeLanguage,
    none: undefined,
  };

  useEffect(() => {
    if (state.status !== "added") {
      return;
    }
    const termInput = formRef.current?.elements.namedItem("term");
    if (termInput instanceof HTMLInputElement) {
      termInput.focus();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-6">
      <FieldGroup className="gap-5">
        {TEXT_FIELDS.map((field) => {
          const error = errors[field.name];
          return (
            <CardTextField
              key={field.name}
              name={field.name}
              label={strings.fields[field.name]}
              labelMark={
                field.isTranslation && (
                  <NativeLanguageMark nativeLanguage={nativeLanguage} name={nativeLanguageName} />
                )
              }
              optionalLabel={isRequired(field.name) ? null : strings.optional}
              multiline={field.multiline}
              lang={fieldLanguages[field.language]}
              defaultValue={values[field.name]}
              hint={field.name === "phonetic" ? strings.phoneticHint : undefined}
              error={error && strings.errors[error]}
            />
          );
        })}
        <PartOfSpeechField
          strings={strings}
          defaultValue={values.partOfSpeech}
          error={errors.partOfSpeech && strings.errors[errors.partOfSpeech]}
        />
      </FieldGroup>
      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? strings.pending : strings.submit}
      </Button>
      <AddCardStatus state={state} code={code} inboxHref={inboxHref} strings={strings} />
    </form>
  );
};

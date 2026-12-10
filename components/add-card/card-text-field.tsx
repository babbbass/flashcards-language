import type { ReactNode } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CARD_FIELD_MAX_LENGTH,
  type CardTextField as CardTextFieldName,
} from "@/lib/cards/card-fields";

type Props = {
  name: CardTextFieldName;
  label: string;
  /** Shown right after the label (the flag of the language to write in). */
  labelMark: ReactNode;
  /** Shown after the label of fields that may stay empty ("optional"). */
  optionalLabel: string | null;
  multiline: boolean;
  /** Language of what is typed (WCAG 3.1.2), when it is known. */
  lang: string | undefined;
  defaultValue: string | undefined;
  hint: string | undefined;
  error: string | undefined;
};

/**
 * One text field of the "Add card" form: label, input (or textarea), hint and error, wired
 * for assistive technologies (`aria-describedby`, `aria-invalid`). Uncontrolled: React resets
 * it to `defaultValue` after each submission.
 */
export const CardTextField = ({
  name,
  label,
  labelMark,
  optionalLabel,
  multiline,
  lang,
  defaultValue,
  hint,
  error,
}: Props) => {
  const inputId = `card-${name}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const inputProps = {
    id: inputId,
    name,
    lang,
    defaultValue,
    required: optionalLabel === null,
    maxLength: CARD_FIELD_MAX_LENGTH[name],
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
  };

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={inputId} className="font-bold">
        {label}
        {labelMark}
        {optionalLabel && (
          <span className="text-muted-foreground font-normal">({optionalLabel})</span>
        )}
      </FieldLabel>
      {multiline ? <Textarea {...inputProps} /> : <Input {...inputProps} />}
      {hint && <FieldDescription id={hintId}>{hint}</FieldDescription>}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
};

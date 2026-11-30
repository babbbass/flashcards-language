import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { PARTS_OF_SPEECH } from "@/lib/cards/card-fields";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  strings: Dictionary["addCard"]["form"];
  defaultValue: string | undefined;
  error: string | undefined;
};

const FIELD_ID = "card-partOfSpeech";

/**
 * Optional part of speech. A native `<select>`: the phone's own picker, keyboard and screen
 * reader support for free. The empty option means "not specified".
 */
export const PartOfSpeechField = ({ strings, defaultValue, error }: Props) => {
  const errorId = error ? `${FIELD_ID}-error` : undefined;

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={FIELD_ID} className="font-bold">
        {strings.fields.partOfSpeech}
        <span className="text-muted-foreground font-normal">({strings.optional})</span>
      </FieldLabel>
      <NativeSelect
        id={FIELD_ID}
        name="partOfSpeech"
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className="w-full"
      >
        <NativeSelectOption value="">{strings.partsOfSpeech.none}</NativeSelectOption>
        {PARTS_OF_SPEECH.map((partOfSpeech) => (
          <NativeSelectOption key={partOfSpeech} value={partOfSpeech}>
            {strings.partsOfSpeech[partOfSpeech]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
};

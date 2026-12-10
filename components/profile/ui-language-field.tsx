import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { isUiLocale, type UiLocale } from "@/lib/i18n/ui-locales";
import type { UiLanguageOption } from "@/lib/profile/ui-language-options";

type Props = {
  options: UiLanguageOption[];
  value: UiLocale;
  onChange: (uiLanguage: UiLocale) => void;
  strings: Dictionary["profile"]["form"]["uiLanguage"];
};

const FIELD_ID = "ui-language";
const HINT_ID = `${FIELD_ID}-hint`;

/** Language of the interface: a native `<select>`, each option written in its own language. */
export const UiLanguageField = ({ options, value, onChange, strings }: Props) => (
  <Field>
    <FieldLabel htmlFor={FIELD_ID} className="font-bold">
      {strings.label}
    </FieldLabel>
    <NativeSelect
      id={FIELD_ID}
      name="uiLanguage"
      value={value}
      onChange={(event) => {
        if (isUiLocale(event.target.value)) {
          onChange(event.target.value);
        }
      }}
      aria-describedby={HINT_ID}
      className="w-full"
    >
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value} lang={option.value}>
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
    <FieldDescription id={HINT_ID}>{strings.hint}</FieldDescription>
  </Field>
);

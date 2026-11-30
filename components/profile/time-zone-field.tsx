import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useDeviceTimeZone } from "@/hooks/use-device-time-zone";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { timeZoneLabel } from "@/lib/profile/time-zones";

type Props = {
  timeZones: string[];
  value: string;
  onChange: (timeZone: string) => void;
  strings: Dictionary["profile"]["form"]["timeZone"];
};

const FIELD_ID = "time-zone";
const HINT_ID = `${FIELD_ID}-hint`;

/**
 * Time zone of the streak days: a native `<select>` over the IANA zones, plus a one-click
 * shortcut to this device's zone when it differs from the selected one.
 */
export const TimeZoneField = ({ timeZones, value, onChange, strings }: Props) => {
  const deviceTimeZone = useDeviceTimeZone();
  const canUseDevice =
    deviceTimeZone !== null && deviceTimeZone !== value && timeZones.includes(deviceTimeZone);

  return (
    <Field>
      <FieldLabel htmlFor={FIELD_ID} className="font-bold">
        {strings.label}
      </FieldLabel>
      <NativeSelect
        id={FIELD_ID}
        name="timezone"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={HINT_ID}
        className="w-full"
      >
        {timeZones.map((timeZone) => (
          <NativeSelectOption key={timeZone} value={timeZone}>
            {timeZoneLabel(timeZone)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <FieldDescription id={HINT_ID}>{strings.hint}</FieldDescription>
      {canUseDevice && (
        <button
          type="button"
          onClick={() => onChange(deviceTimeZone)}
          className="focus-visible:ring-ring/50 self-start rounded-md text-sm font-bold underline underline-offset-4 outline-none focus-visible:ring-4"
        >
          {strings.useDevice} ({timeZoneLabel(deviceTimeZone)})
        </button>
      )}
    </Field>
  );
};

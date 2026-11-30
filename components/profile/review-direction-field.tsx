import type { Direction } from "@/generated/prisma/enums";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { DirectionOption } from "@/lib/profile/direction-options";

type Props = {
  options: DirectionOption[];
  value: Direction;
  onChange: (direction: Direction) => void;
  strings: Dictionary["profile"]["form"]["direction"];
};

const HINT_ID = "review-direction-hint";

/**
 * Card direction: native radio buttons in a fieldset (arrow keys, screen readers and form
 * submission for free), each drawn as a card with its title and what it means.
 */
export const ReviewDirectionField = ({ options, value, onChange, strings }: Props) => (
  <fieldset aria-describedby={HINT_ID} className="flex flex-col gap-3">
    <legend className="mb-1 font-bold">{strings.legend}</legend>
    <p id={HINT_ID} className="text-muted-foreground -mt-2 text-sm">
      {strings.hint}
    </p>
    {options.map((option) => {
      const titleId = `review-direction-${option.value}`;
      const descriptionId = `${titleId}-description`;
      return (
        <label
          key={option.value}
          className="border-ink has-checked:bg-primary/15 has-checked:shadow-brutal-sm has-focus-visible:ring-ring/50 flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 has-focus-visible:ring-4"
        >
          <input
            type="radio"
            name="reviewDirection"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            // Named by its title only; the meaning is read as its description
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="accent-primary mt-1 size-4 shrink-0 outline-none"
          />
          <span className="flex flex-col gap-1">
            <span id={titleId} className="font-bold">
              {option.title}
            </span>
            <span id={descriptionId} className="text-muted-foreground text-sm">
              {option.description}
            </span>
          </span>
        </label>
      );
    })}
  </fieldset>
);

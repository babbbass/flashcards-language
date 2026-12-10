type Props = {
  note: string | null;
  label: string;
};

/** Usage note, when the card has one. */
export const CardNote = ({ note, label }: Props) =>
  note ? (
    <dl className="bg-muted w-full rounded-xl p-4 text-left">
      <dt className="text-muted-foreground text-xs font-bold uppercase">{label}</dt>
      <dd>{note}</dd>
    </dl>
  ) : null;

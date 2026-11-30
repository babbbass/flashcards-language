const FIELDS = 4;

/** Placeholder of the "Add card" form while the user loads. */
export const AddCardSkeleton = () => (
  <div aria-busy="true" className="flex flex-col gap-5">
    {Array.from({ length: FIELDS }, (_, index) => (
      <div
        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders, never reordered
        key={index}
        className="bg-muted h-16 animate-pulse rounded-xl motion-reduce:animate-none"
      />
    ))}
  </div>
);

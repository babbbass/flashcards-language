const ROWS = 3;

/** Placeholder of the Decks tab while the decks stream in. */
export const DecksSkeleton = () => (
  <div aria-busy="true" className="flex flex-col gap-4">
    {Array.from({ length: ROWS }, (_, index) => (
      <div
        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders, never reordered
        key={index}
        className="bg-muted h-44 animate-pulse rounded-2xl motion-reduce:animate-none"
      />
    ))}
  </div>
);

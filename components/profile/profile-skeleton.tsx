/** Placeholder of the Profile tab while the user's settings stream in. */
export const ProfileSkeleton = () => (
  <div aria-busy="true" className="flex flex-col gap-6">
    <div className="bg-muted h-96 animate-pulse rounded-2xl motion-reduce:animate-none" />
    <div className="bg-muted h-32 animate-pulse rounded-2xl motion-reduce:animate-none" />
  </div>
);

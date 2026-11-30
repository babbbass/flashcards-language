import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/** A titled block of the Profile tab, named by its heading. */
export const ProfileSection = ({ id, title, children }: Props) => (
  <section
    aria-labelledby={id}
    className="border-ink bg-card shadow-brutal flex flex-col gap-5 rounded-2xl border-3 p-5"
  >
    <h2 id={id} className="text-2xl">
      {title}
    </h2>
    {children}
  </section>
);

import type { ReactNode } from "react";

/** A page section: one `h2`, a stable id for links and for the trail of Phase 3. */
export function Section({
  id,
  title,
  children,
  intro,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 py-(--space-section)">
      <div className="mx-auto w-full max-w-6xl px-(--space-gutter)">
        <h2 id={`${id}-title`} className="text-2xl text-ink md:text-4xl">
          {title}
        </h2>
        {intro}
        <div className="mt-8 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

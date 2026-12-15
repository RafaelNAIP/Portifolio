import { formatMonthYear } from "@/content";
import { experience } from "@/content/data";
import type { Content, ExperienceData } from "@/content/types";
import { Section } from "./section";

/** A result: the number (milestone color) first, then what it measured. */
function Result({ metric, children }: { metric?: string; children: React.ReactNode }) {
  return (
    <>
      {metric ? (
        <span data-milestone className="mr-2 font-display text-2xl text-mark">
          {metric}
        </span>
      ) : (
        <span aria-hidden="true" className="mr-3 inline-block size-2 border border-line align-middle" />
      )}{" "}
      {children}
    </>
  );
}

function House({ item, last }: { item: ExperienceData; last: boolean }) {
  return (
    <div aria-hidden="true" className="flex flex-col items-center">
      <div
        data-milestone
        className="grid size-12 shrink-0 place-items-center rounded-md border-2 border-mark font-display text-base text-mark"
      >
        ’{String(item.start.year).slice(2)}
      </div>
      {!last && <div className="mt-2 flex-1 border-l-2 border-dashed border-line" />}
    </div>
  );
}

function Job({ item, content }: { item: ExperienceData; content: Content }) {
  const { experience: ex } = content;
  const titleId = `job-${item.id}`;
  return (
    <article aria-labelledby={titleId} className="pb-12 md:pb-16">
      <h3 id={titleId} className="text-xl text-ink">
        {item.role}
      </h3>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3 text-base">
        <span className="font-semibold text-ink">{item.company}</span>
        <span className="text-muted">
          {formatMonthYear(content, item.start)} - {formatMonthYear(content, item.end)}
        </span>
      </p>
      <p className="mt-4 max-w-[65ch] text-base text-muted">{ex.items[item.id].summary}</p>
      {item.highlights.length > 0 && (
        <ul className="mt-4 flex max-w-[65ch] flex-col gap-3 text-base text-ink">
          {item.highlights.map((h) => (
            <li key={h.id} className={h.metric ? undefined : "pl-6 -indent-6"}>
              <Result metric={h.metric}>{ex.highlights[h.id]}</Result>
            </li>
          ))}
        </ul>
      )}
      {item.engagements && (
        <>
          <p className="mt-6 text-sm font-semibold text-muted">{ex.clientsLabel}</p>
          <ul className="mt-2 flex max-w-[65ch] flex-col gap-3 text-base text-ink">
            {item.engagements.map((e) => (
              <li key={e.id}>
                <span className="font-semibold">{e.client}</span> <span className="text-muted">·</span>{" "}
                {e.metric ? (
                  <span data-milestone className="mr-1 font-display text-2xl text-mark">
                    {e.metric}
                  </span>
                ) : null}{" "}
                {ex.engagements[e.id]}
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

export function Experience({ content }: { content: Content }) {
  return (
    <Section id="experience" title={content.experience.heading}>
      <ol className="flex flex-col">
        {experience.map((item, i) => (
          <li key={item.id} className="grid grid-cols-[3rem_1fr] gap-x-5 md:gap-x-8">
            <House item={item} last={i === experience.length - 1} />
            <Job item={item} content={content} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
